# opencode 资讯机器人

飞书上的竞品资讯推送和分析机器人。关注小米电视儿童教育领域的竞品动态。

## 快速开始

### 1. 启动机器人

```bash
cd ~/opencode-news-bot
npm run dev
```

机器人会在 `http://localhost:3000` 启动。

### 2. 配置 Webhook（重要！）

因为本地环境飞书无法直接访问，需要使用内网穿透工具。

**使用 ngrok：**

```bash
# 另开一个终端窗口
ngrok http 3000
```

会得到类似这样的 URL：
```
https://xxxx-xxxx-xxxx.ngrok.io
```

然后在飞书应用中配置这个 URL 作为 Webhook。

### 3. 在飞书中测试

找到机器人，发送命令：

```
/help
```

## 可用命令

| 命令 | 说明 | 例子 |
|------|------|------|
| `/help` | 显示帮助信息 | `/help` |
| `/news <竞品>` | 查询竞品资讯 | `/news TCL电视` |
| `/news <竞品> <维度>` | 查询特定维度 | `/news TCL电视 product` |
| `/compare <竞品1> <竞品2>` | 对标分析 | `/compare TCL电视 创维电视` |
| `/trend <维度>` | 行业趋势 | `/trend business` |
| `/subscribe` | 订阅管理 | `/subscribe` |

## 支持的竞品

### 国内（高优先级）
- TCL电视
- 创维电视
- 海信电视
- 华为电视
- 海尔电视

### 国际（中优先级）
- YouTube Kids
- Kidoodle
- VIDAA Kids

## 关注维度

| 维度 | 说明 | 关键词 |
|------|------|--------|
| `business` | 商业化 | 会员、订阅、商城、衍生品 |
| `product` | 产品功能 | AI伴学、多孩、分龄推荐 |
| `market` | 市场动态 | 融资、新品、市场份额 |
| `content` | 内容生态 | 教育内容、IP合作 |
| `safety` | 家长控制 | 防沉迷、隐私保护 |

## 项目结构

```
opencode-news-bot/
├── src/
│   ├── index.ts              # 主程序（HTTP 服务器）
│   ├── feishu/
│   │   └── client.ts         # 飞书 API 客户端
│   ├── commands/
│   │   └── handler.ts        # 命令处理
│   └── utils/
├── config/
│   └── keywords.json         # 竞品和维度关键词
├── dist/                     # 编译的 JavaScript
├── SETUP.md                  # 详细配置指南
└── package.json
```

## 开发命令

```bash
# 安装依赖
npm install

# 编译 TypeScript
npm run build

# 本地开发（需要再开一个窗口运行 ngrok）
npm run dev

# 生产运行
npm start

# 测试飞书连接
npx ts-node test-connection.ts
```

## 部署

### 使用 pm2 保持后台运行

```bash
npm install -g pm2

# 启动
pm2 start dist/index.js --name opencode-bot

# 查看状态
pm2 status

# 查看日志
pm2 logs opencode-bot

# 重启
pm2 restart opencode-bot

# 开机自启
pm2 startup
pm2 save
```

### Docker 部署

```dockerfile
FROM node:20

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY dist ./dist
COPY config ./config

ENV PORT=3000
EXPOSE 3000

CMD ["node", "dist/index.js"]
```

## 环境变量

```
FEISHU_APP_ID=cli_a930d17fd3b9dbce
FEISHU_APP_SECRET=bQE3qajjXF5MxFwwZQjRVgloutz4gn8m
PORT=3000
LOG_LEVEL=info
```

## 后续功能

- [ ] 新闻爬虫集成（36氪、虎嗅等）
- [ ] Claude API 自动摘要
- [ ] 飞书多维表格存储
- [ ] 定时推送功能
- [ ] 用户订阅管理
- [ ] 前端可视化界面

## 常见问题

**Q: 如何让飞书在本地访问机器人？**
A: 使用 ngrok 或 frp 进行内网穿透。

**Q: 机器人无法收到消息？**
A: 检查 Webhook URL 是否正确配置，以及是否订阅了 `im.message.receive_v1` 事件。

**Q: 如何持续运行机器人？**
A: 使用 pm2 或在云服务器上部署。

## 许可证

MIT

## 联系方式

有任何问题，欢迎反馈！
