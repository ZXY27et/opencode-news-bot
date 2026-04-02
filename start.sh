#!/bin/bash

# opencode 资讯机器人 - 快速启动脚本

echo "🚀 启动 opencode 资讯机器人..."
echo ""

# 检查依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖..."
    npm install
    echo ""
fi

# 编译 TypeScript
if [ ! -d "dist" ]; then
    echo "🔨 编译 TypeScript..."
    npm run build
    echo ""
fi

# 启动机器人
echo "⚙️ 启动机器人..."
echo "🔗 访问地址：http://localhost:3000"
echo "📝 需要内网穿透！在另一个终端运行："
echo "   ngrok http 3000"
echo ""
echo "💬 在飞书中发送 /help 查看命令"
echo ""

npm run dev
