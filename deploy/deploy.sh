#!/usr/bin/env bash
set -euo pipefail

TARGET="${1:?Usage: deploy.sh <private|public> <image>}"
IMAGE="${2:?Usage: deploy.sh <private|public> <image>}"

ENV_FILE="${ENV_FILE:-.env.docker}"
CONTAINER="yojana"

case "$TARGET" in
  private)
    HOST="${PRIVATE_HOST:-192.168.56.10}"
    SSH_USER="${PRIVATE_USER:-yojana}"
    SSH_KEY="${PRIVATE_KEY:-$HOME/.ssh/id_ed25519}"
    PUBLISH="${HOST}:3000:3000"
    URL="http://${HOST}:3000"
    ;;
  public)
    HOST="${PUBLIC_HOST:?Set PUBLIC_HOST to the EC2 public IP address}"
    SSH_USER="${PUBLIC_USER:-ubuntu}"
    SSH_KEY="${PUBLIC_KEY:-$HOME/.ssh/yojana-ec2.pem}"
    PUBLISH="80:3000"
    URL="http://${HOST}"
    ;;
  *)
    echo "Target must be 'private' or 'public', not '$TARGET'" >&2
    exit 1
    ;;
esac

if [ ! -f "$ENV_FILE" ]; then
  echo "Settings file '$ENV_FILE' not found. Run from the repo root." >&2
  exit 1
fi

SSH_OPTS=(-i "$SSH_KEY" -o StrictHostKeyChecking=accept-new)
REMOTE="${SSH_USER}@${HOST}"

echo ">>> Deploying $IMAGE to the $TARGET server ($HOST)"

echo ">>> Copying run-time settings"
scp "${SSH_OPTS[@]}" "$ENV_FILE" "$REMOTE:.env.docker"

echo ">>> Pulling the new image and replacing the container"
ssh "${SSH_OPTS[@]}" "$REMOTE" bash -s -- "$IMAGE" "$CONTAINER" "$PUBLISH" <<'ON_SERVER'
set -euo pipefail
IMAGE="$1"; CONTAINER="$2"; PUBLISH="$3"
chmod 600 ~/.env.docker
docker pull "$IMAGE"
docker rm -f "$CONTAINER" >/dev/null 2>&1 || true
docker run -d --name "$CONTAINER" --restart unless-stopped \
  -p "$PUBLISH" --env-file ~/.env.docker "$IMAGE"
docker image prune -f >/dev/null
ON_SERVER

echo ">>> Waiting for the app to answer at $URL"
for attempt in $(seq 1 20); do
  if curl -fsS -o /dev/null "$URL"; then
    echo ">>> Deployed: $URL is live"
    exit 0
  fi
  sleep 3
done

echo "The app did not answer at $URL within 60 seconds. Last log lines:" >&2
ssh "${SSH_OPTS[@]}" "$REMOTE" docker logs --tail 30 "$CONTAINER" >&2 || true
exit 1