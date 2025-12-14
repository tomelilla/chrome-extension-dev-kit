#!/bin/bash

# Chrome Extension Dev Kit - Demo Server
# Author: GeminiCLI exp-1206

# 從第一個參數獲取 Port，預設 8000
PORT=${1:-8000}

echo "🚀 Starting Chrome Extension Dev Kit Demo Server..."
echo ""

# 檢查是否安裝 Python
if command -v python3 &> /dev/null; then
    echo "✅ Using Python 3"
    echo "📂 Serving from: $(pwd)"
    echo "🌐 Open: http://localhost:$PORT/demo/demo.html"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python3 -m http.server $PORT
elif command -v python &> /dev/null; then
    echo "✅ Using Python 2"
    echo "📂 Serving from: $(pwd)"
    echo "🌐 Open: http://localhost:$PORT/demo/demo.html"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    python -m SimpleHTTPServer $PORT
else
    echo "❌ Python not found!"
    echo "Please install Python or use another HTTP server."
    exit 1
fi
