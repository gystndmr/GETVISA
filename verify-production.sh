#!/bin/bash
echo "Testing production build..."
NODE_ENV=production timeout 2 node dist/index.js 2>&1 | head -20
