#!/usr/bin/env python3

import argparse
import ipaddress
import json
import os
import shlex
import subprocess
import sys
import urllib.request
from pathlib import Path

import yaml  

RULES_FILE = Path(__file__).with_name("rules.yml")


def my_public_ip():
   
    with urllib.request.urlopen("https://checkip.amazonaws.com", timeout=10) as reply:
        return reply.read().decode().strip()


def load_rules(target):
    
    data = yaml.safe_load(RULES_FILE.read_text()) or {}
    raw_rules = data.get(target)
    if not raw_rules:
        sys.exit(f"No rules for '{target}' in {RULES_FILE}")

    rules = []
    for number, raw in enumerate(raw_rules, start=1):
        try:
            port = int(raw["port"])
            protocol = str(raw.get("protocol", "tcp")).lower()
            source = str(raw["source"])
            if source == "my-ip":
                source = my_public_ip() + "/32"
            network = ipaddress.ip_network(source, strict=False)
        except (KeyError, TypeError, ValueError) as problem:
            sys.exit(f"Rule {number} for '{target}' is not valid: {problem}")
        if not 1 <= port <= 65535:
            sys.exit(f"Rule {number} for '{target}': port {port} is not between 1 and 65535")
        if protocol not in ("tcp", "udp"):
            sys.exit(f"Rule {number} for '{target}': protocol must be tcp or udp, not {protocol}")
        rules.append({
            "port": port,
            "protocol": protocol,
            "source": str(network),
            "description": str(raw.get("description", "")),
        })

    if not any(rule["port"] == 22 for rule in rules):
        sys.exit(f"Refusing to apply: the '{target}' rules have no SSH (port 22) rule, "
                 "which would lock you and Jenkins out of the server.")
    return rules


def show(rules):
    for rule in rules:
        print(f"  allow {rule['protocol']}/{rule['port']:<5} from {rule['source']:<18} {rule['description']}")

def apply_private(rules, dry_run):
    host = os.environ.get("PRIVATE_HOST", "192.168.56.10")
    user = os.environ.get("PRIVATE_USER", "yojana")
    key = os.environ.get("PRIVATE_KEY", str(Path.home() / ".ssh" / "id_ed25519"))

    commands = [
        "set -e",
        "sudo ufw --force reset > /dev/null",
        "sudo ufw default deny incoming",
        "sudo ufw default allow outgoing",
    ]
    for rule in rules:
        commands.append(
            f"sudo ufw allow from {rule['source']} to any port {rule['port']} "
            f"proto {rule['protocol']} comment {shlex.quote(rule['description'])}"
        )
    commands += ["sudo ufw --force enable", "sudo ufw status numbered"]
    script = "\n".join(commands) + "\n"

    if dry_run:
        print(f"Would run on {user}@{host}:\n{script}")
        return
    subprocess.run(
        ["ssh", "-i", key, "-o", "StrictHostKeyChecking=accept-new", f"{user}@{host}", "bash -s"],
        input=script, text=True, check=True,
    )




def aws(*args):
    result = subprocess.run(["aws", *args, "--output", "json"], capture_output=True, text=True)
    if result.returncode != 0:
        sys.exit(f"AWS CLI error: {result.stderr.strip()}")
    return json.loads(result.stdout) if result.stdout.strip() else {}


def permission(protocol, from_port, to_port, cidr, description=""):
    is_ipv6 = ":" in cidr
    address = {"CidrIpv6" if is_ipv6 else "CidrIp": cidr}
    if description:
        address["Description"] = description
    rule = {"IpProtocol": protocol, ("Ipv6Ranges" if is_ipv6 else "IpRanges"): [address]}
    if protocol != "-1":  # "-1" means all traffic, which has no ports
        rule["FromPort"], rule["ToPort"] = from_port, to_port
    return rule


def apply_public(rules, dry_run):
    name = os.environ.get("SECURITY_GROUP", "yojana-sg")
    groups = aws("ec2", "describe-security-groups",
                 "--filters", f"Name=group-name,Values={name}")["SecurityGroups"]
    if not groups:
        sys.exit(f"No security group named '{name}' in this region. "
                 "Check AWS_DEFAULT_REGION is ap-southeast-2.")
    group_id = groups[0]["GroupId"]

    current = set()
    for perm in groups[0]["IpPermissions"]:
        for address in perm.get("IpRanges", []) + perm.get("Ipv6Ranges", []):
            cidr = address.get("CidrIp") or address.get("CidrIpv6")
            current.add((perm["IpProtocol"], perm.get("FromPort"), perm.get("ToPort"), cidr))

    wanted = {(r["protocol"], r["port"], r["port"], r["source"]): r["description"] for r in rules}

    to_add = [key for key in wanted if key not in current]
    to_remove = [key for key in current if key not in wanted]

    print(f"Security group {name} ({group_id}): {len(to_add)} to add, {len(to_remove)} to remove")
    for key in to_add:
        print(f"  + {key[0]}/{key[1]} from {key[3]}")
    for key in to_remove:
        print(f"  - {key[0]}/{key[1]} from {key[3]}")
    if dry_run or not (to_add or to_remove):
        return
    if to_add:
        aws("ec2", "authorize-security-group-ingress", "--group-id", group_id, "--ip-permissions",
            json.dumps([permission(*key, wanted[key]) for key in to_add]))
    if to_remove:
        aws("ec2", "revoke-security-group-ingress", "--group-id", group_id, "--ip-permissions",
            json.dumps([permission(*key) for key in to_remove]))
    print("Security group updated.")


def main():
    parser = argparse.ArgumentParser(description="Apply firewall/rules.yml to a server.")
    parser.add_argument("target", choices=["private", "public"])
    parser.add_argument("--dry-run", action="store_true", help="show the changes without making them")
    args = parser.parse_args()

    rules = load_rules(args.target)
    print(f"Firewall rules for the {args.target} server:")
    show(rules)

    if args.target == "private":
        apply_private(rules, args.dry_run)
    else:
        apply_public(rules, args.dry_run)

if __name__ == "__main__":
    main()