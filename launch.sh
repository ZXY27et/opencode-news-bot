#!/bin/bash

# 🚀 opencode 机器人一键启动脚本

set -e

echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║      🚀 opencode 飞书机器人启动助手                         ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 错误：Node.js 未安装"
    echo "请先安装 Node.js: https://nodejs.org"
    exit 1
fi

# 检查 npm 依赖
if [ ! -d "node_modules" ]; then
    echo "📦 正在安装依赖..."
    npm install
    echo ""
fi

# 检查编译
if [ ! -d "dist" ]; then
    echo "🔨 正在编译 TypeScript..."
    npm run build
    echo ""
fi

# 检查 .env
if [ ! -f ".env" ]; then
    echo "❌ 错误：.env 文件不存在"
    echo "请复制 .env.example 为 .env 并填入飞书凭证"
    exit 1
fi

echo "✅ 环境检查完成"
echo ""
echo "📋 配置信息："
echo "   App ID: $(grep FEISHU_APP_ID .env | cut -d '=' -f2)"
echo ""

# 检查 ngrok
if ! command -v ngrok &> /dev/null; then
    echo "⚠️  ngrok 未安装"
    echo "为了本地测试，建议安装 ngrok: brew install ngrok"
    echo ""
fi

echo "🚀 即将启动机器人..."
echo ""
echo "┌────────────────────────────────────────────────────────────┐"
echo "│  重要：需要在另一个终端窗口运行内网穿透工具                │"
echo "│                                                            │"
echo "│  在新终端中运行：                                          │"
echo "│  ngrok http 3000                                           │"
echo "│                                                            │"
echo "│  然后复制输出的 URL (https://xxxx.ngrok.io)，              │"
echo "│  粘贴到飞书应用的 Webhook 配置中                           │"
echo "└────────────────────────────────────────────────────────────┘"
echo ""

read -p "按 Enter 继续启动机器人..."
echo ""

echo "🔧 启动中..."
echo ""

npm run dev
