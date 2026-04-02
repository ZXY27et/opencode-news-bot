# 🚀 飞书机器人 - 5分钟快速启动

## ✅ 已完成

你的飞书 opencode 资讯机器人已经完全配置好了！

- ✅ 项目结构已创建
- ✅ 飞书 API 连接已测试通过
- ✅ 命令系统已就位
- ✅ 环境变量已配置

## 🎯 立即启动

### 步骤 1：启动本地机器人

```bash
cd ~/opencode-news-bot
npm run dev
```

你会看到：
```
Bot server listening on port 3000
Webhook URL should be: http://your-domain:3000
```

**保持这个终端窗口打开！**

### 步骤 2：设置内网穿透（新开一个终端）

```bash
# 如果没装 ngrok，先装一下
brew install ngrok

# 启动 ngrok
ngrok http 3000
```

你会看到：
```
Forwarding    https://xxxx-xxxx-xxxx.ngrok.io -> http://localhost:3000
```

**复制这个 URL（格式：https://xxxxx.ngrok.io）**

### 步骤 3：配置飞书 Webhook

1. 打开飞书开放平台：https://open.feishu.cn/app
2. 找到应用 `cli_a930d17fd3b9dbce`
3. 进入"事件与回调"配置
4. 填入 Webhook URL：粘贴第 2 步得到的 URL
5. 保存

### 步骤 4：测试机器人

在飞书中给机器人发送消息：

```
/help
```

如果收到帮助信息，**恭喜！机器人已经可以用了！🎉**

## 📝 可用命令

```
/help                              # 显示帮助
/news TCL电视                      # 查询竞品资讯
/news TCL电视 product             # 查询特定维度资讯
/compare TCL电视 创维电视         # 对标分析
/trend business                    # 行业趋势分析
/subscribe                         # 管理订阅
```

## 📚 文档

- **[README.md](README.md)** - 完整说明文档
- **[SETUP.md](SETUP.md)** - 详细配置指南
- **[NGROK_SETUP.md](NGROK_SETUP.md)** - 内网穿透配置

## 🔧 项目文件说明

```
~/opencode-news-bot/
├── src/index.ts                # 核心程序（HTTP 服务器）
├── src/feishu/client.ts        # 飞书 API 客户端
├── src/commands/handler.ts     # 命令处理
├── config/keywords.json        # 竞品和维度配置
├── .env                        # 环境变量（已配置）
├── package.json                # 项目依赖
└── dist/                       # 编译后的代码
```

## ⚡ 快速命令参考

```bash
# 开发
npm run dev              # 本地开发（自动重启）
npm run build            # 编译 TypeScript
npm start                # 生产运行

# 测试
npx ts-node test-connection.ts    # 测试飞书连接

# 部署
pm2 start dist/index.js --name opencode-bot
pm2 save
pm2 startup
```

## 🐛 遇到问题？

### 机器人收不到消息

检查清单：
1. ✅ ngrok 是否还在运行（第二个终端）
2. ✅ 本地机器人是否在运行（`npm run dev`）
3. ✅ Webhook URL 是否正确配置
4. ✅ 在飞书中是否订阅了机器人

### 连接超时或错误

```bash
# 查看本地机器人日志
# 第一个终端会显示错误信息

# 重启机器人
# 按 Ctrl+C 停止，然后重新运行 npm run dev
```

## 🚢 下一步

现在机器人可以收发消息了！下一步需要：

1. **集成新闻爬虫** - 获取真实的竞品资讯
2. **集成 Claude API** - AI 自动摘要和分析
3. **飞书多维表格** - 存储竞品数据
4. **定时推送** - 自动推送摘要

准备好了吗？🚀

---

**提示：** 每次重新启动电脑或 ngrok 超时后，都需要重复"步骤 1-4"。
