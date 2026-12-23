#!/usr/bin/env bash
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive
DEPLOY_USER="${SUDO_USER:-yojana}"

echo ">>> Updating package lists"
apt-get update -y

echo ">>> Installing Docker"
if ! command -v docker >/dev/null 2>&1; then
  curl -fsSL https://get.docker.com | sh
fi
systemctl enable --now docker
usermod -aG docker "$DEPLOY_USER"

echo ">>> Configuring the ufw firewall"
apt-get install -y ufw
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp
ufw allow from 192.168.56.0/24 to any port 3000 proto tcp
ufw --force enable
ufw status verbose

echo ">>> Letting $DEPLOY_USER change ufw rules without a password (for apply_rules.py and Jenkins)"
echo "$DEPLOY_USER ALL=(root) NOPASSWD: /usr/sbin/ufw" > /etc/sudoers.d/90-yojana-ufw
chmod 440 /etc/sudoers.d/90-yojana-ufw
visudo -cf /etc/sudoers.d/90-yojana-ufw

echo ">>> Done: Docker $(docker --version | cut -d' ' -f3) and ufw are ready"