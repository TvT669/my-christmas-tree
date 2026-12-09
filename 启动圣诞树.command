#!/bin/bash
# 双击运行：启动本地服务器并在浏览器里打开圣诞树。关闭这个终端窗口即停止。
cd "$(dirname "$0")"
PORT=8765
URL="http://localhost:$PORT/christmas_tree_touch%26gesture.html"

# 已经在运行就直接打开
if curl -s -o /dev/null "http://localhost:$PORT/"; then
    open "$URL"
    exit 0
fi

echo "🎄 圣诞树已启动：$URL"
echo "   关闭这个窗口即可停止。"
(sleep 1 && open "$URL") &
python3 -m http.server $PORT >/dev/null 2>&1
