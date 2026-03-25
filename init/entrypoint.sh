#!/bin/sh

INIT_DIR="/app/scripts"

if [ -d "$INIT_DIR" ]; then
  # Find and execute all .sh files in alphabetical order
  for f in $(find "$INIT_DIR" -type f -name "*.sh" | sort); do
    echo "Executing $f"
    /bin/sh "$f"
  done
fi

exec "$@"
