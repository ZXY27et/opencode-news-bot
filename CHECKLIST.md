# ✅ 飞书机器人 - 部署检查清单

## 本地开发环境检查

- [x] Node.js 已安装
- [x] npm 依赖已安装 (`npm install`)
- [x] TypeScript 已编译 (`npm run build`)
- [x] .env 文件已配置
- [x] 飞书连接已测试 (`npx ts-node test-connection.ts`)

## 飞书应用配置检查

- [ ] 已登录飞书开放平台 (https://open.feishu.cn)
- [ ] 找到应用 `cli_a930d17fd3b9dbce`
- [ ] 已订阅事件 `im.message.receive_v1`
- [ ] 已配置 Webhook URL（待启动后设置）

## 启动流程

### 步骤 1: 启动本地机器人

```bash
cd ~/opencode-news-bot
npm run dev
```

- [ ] 看到 "Bot server listening on port 3000"
- [ ] 没有错误信息

### 步骤 2: 启动内网穿透

```bash
ngrok http 3000
```

- [ ] ngrok 已安装 (`brew install ngrok`)
- [ ] 看到 "Forwarding https://xxxx.ngrok.io -> http://localhost:3000"

### 步骤 3: 配置飞书 Webhook

- [ ] 打开飞书开放平台应用设置
- [ ] 进入"事件与回调"配置
- [ ] 填入 Webhook URL: `https://xxxx.ngrok.io`
- [ ] 点击验证（应该通过）
- [ ] 保存配置

### 步骤 4: 测试机器人

- [ ] 在飞书中找到机器人
- [ ] 发送 `/help` 命令
- [ ] 收到帮助信息回复

## 常见问题排查

### ngrok 无法启动
- [ ] 检查 3000 端口是否被占用: `lsof -i :3000`
- [ ] 如果被占用，改用其他端口并在 ngrok 中配置
- [ ] 重启终端后重试

### 机器人无法收到消息
- [ ] 本地机器人是否还在运行 (终端 1)
- [ ] ngrok 是否还在运行 (终端 2)
- [ ] Webhook URL 是否正确配置
- [ ] 飞书中是否成功订阅机器人

### Webhook 验证失败
- [ ] 检查 ngrok URL 是否正确
- [ ] 检查本地机器人是否正常运行
- [ ] 查看本地机器人日志中的错误信息

## 下一步

机器人能够收发消息后：

- [ ] 集成新闻爬虫 (Phase 2)
- [ ] 集成 Claude API (Phase 3)
- [ ] 集成飞书多维表格 (Phase 4)
- [ ] 添加定时推送 (Phase 5)

---

**完成这个清单后，您的飞书机器人就可以投入使用了！** 🎉
