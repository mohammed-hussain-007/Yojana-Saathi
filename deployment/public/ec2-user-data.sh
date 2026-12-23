#!/bin/bash

set -euo pipefail
export DEBIAN_FRONTEND=noninteractive

echo ">>> Updating package lists"
apt-get update -y

echo ">>> Installing Docker"
if ! command -v docker >/dev/null 2>&1; then
  curl -fsSL https://get.docker.com | sh
fi
systemctl enable --now docker
usermod -aG docker ubuntu

echo ">>> Done: Docker $(docker --version | cut -d' ' -f3) is ready"
