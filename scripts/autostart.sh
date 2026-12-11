#!/bin/sh
# Keep the leaderboard running in the background on this Mac (macOS LaunchAgent).
#   sh scripts/autostart.sh on    start now and at every login, restart if it crashes
#   sh scripts/autostart.sh off   stop it and remove the LaunchAgent
set -e
LABEL="local.thank-me-later-leaderboard"
PLIST="$HOME/Library/LaunchAgents/$LABEL.plist"
DIR="$(cd "$(dirname "$0")/.." && pwd -P)"
NODE="$(command -v node)"
TREG_DIR="$(dirname "$(command -v treg || echo /usr/local/bin/treg)")"

case "$1" in
  on)
    [ -n "$NODE" ] || { echo "node not found on PATH"; exit 1; }
    mkdir -p "$DIR/logs" "$HOME/Library/LaunchAgents"
    cat > "$PLIST" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>$LABEL</string>
  <key>ProgramArguments</key>
  <array><string>$NODE</string><string>$DIR/server.mjs</string></array>
  <key>WorkingDirectory</key><string>$DIR</string>
  <key>EnvironmentVariables</key>
  <dict>
    <key>PATH</key><string>$TREG_DIR:$(dirname "$NODE"):/usr/local/bin:/opt/homebrew/bin:/usr/bin:/bin</string>
    <key>PORT</key><string>${PORT:-4747}</string>
    <key>REFRESH_MINUTES</key><string>${REFRESH_MINUTES:-180}</string>
    <key>PUBLISH</key><string>${PUBLISH:-1}</string>
  </dict>
  <key>RunAtLoad</key><true/>
  <key>KeepAlive</key><true/>
  <key>ThrottleInterval</key><integer>30</integer>
  <key>StandardOutPath</key><string>$DIR/logs/server.log</string>
  <key>StandardErrorPath</key><string>$DIR/logs/server.log</string>
</dict>
</plist>
PLIST
    launchctl bootout "gui/$(id -u)/$LABEL" 2>/dev/null || true
    # bootout returns before the old service has fully stopped, and bootstrap
    # fails (error 5) until it has, so retry for a few seconds.
    n=0
    until launchctl bootstrap "gui/$(id -u)" "$PLIST" 2>/dev/null; do
      n=$((n + 1))
      [ "$n" -ge 10 ] && { echo "launchctl bootstrap failed"; exit 1; }
      sleep 1
    done
    echo "Running: http://localhost:${PORT:-4747}  (logs: $DIR/logs/server.log)"
    ;;
  off)
    launchctl bootout "gui/$(id -u)/$LABEL" 2>/dev/null || true
    rm -f "$PLIST"
    echo "Stopped and removed $LABEL"
    ;;
  *)
    echo "usage: sh scripts/autostart.sh on|off"; exit 1 ;;
esac
