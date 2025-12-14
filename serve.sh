#!/bin/bash

# Chrome Extension UI Kit - Demo Server
# Author: GeminiCLI exp-1206

echo "🚀 Starting Chrome Extension UI Kit Demo Server..."
echo ""

# 檢查是否安裝 Python
if command -v python3 &> /dev/null; then
    echo "✅ Using Python 3"
    echo "📂 Serving from: $(pwd)"
    echo "🌐 Open: http://localhost:8000/demo/demo.html"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "✅ Using Python 2"
    echo "📂 Serving from: $(pwd)"
    echo "🌐 Open: http://localhost:8000/demo/demo.html"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python -m SimpleHTTPServer 8000
else
    echo "❌ Python not found!"
    echo "Please install Python or use another HTTP server."
    exit 1
fi
