
#!/bin/bash
set -euo pipefail

echo "Building application..."

mkdir -p dist

tar -czf dist/application.tar.gz \
  src package.json package-lock.json

echo "Build completed successfully."

ls -lh dist/
