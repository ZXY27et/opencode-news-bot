# opencode 资讯机器人 - 快速配置指南

## 1. 项目准备完成 ✅

已为你创建完整的机器人项目，位置：`~/opencode-news-bot`

### 项目结构
```
opencode-news-bot/
├── src/
│   ├── index.ts              # 主程序（HTTP 服务器）
│   ├── feishu/
│   │   └── client.ts         # 飞书 API 客户端
│   ├── commands/
│   │   └── handler.ts        # 命令处理器
│   └── utils/                # 工具函数
├── config/
│   └── keywords.json         # 竞品和维度配置
├── dist/                     # 编译后的 JavaScript
├── package.json              # 项目依赖
├── tsconfig.json             # TypeScript 配置
├── .env                      # 环境变量（已配置）
└── .env.example              # 环境变量示例
```

## 2. 环境配置 ✅

已配置的信息：
- ✅ `FEISHU_APP_ID`: `cli_a930d17fd3b9dbce`
- ✅ `FEISHU_APP_SECRET`: `bQE3qajjXF5MxFwwZQjRVgloutz4gn8m`

## 3. 部署机器人

### 方案 A：本地测试（推荐先用这个）

```bash
cd ~/opencode-news-bot
npm run dev
```

机器人会在 `http://localhost:3000` 启动。

**但需要让飞书能访问到这个地址，所以需要内网穿透：**

使用 ngrok 或其他工具：
```bash
ngrok http 3000
```

会得到一个公网 URL，如：`https://xxxx-xx-xxx-xxx.ngrok.io`

### 方案 B：云服务器部署

1. 上传项目到服务器
2. 在服务器上运行：
   ```bash
   npm run build
   npm start
   ```
3. 配置反向代理指向 3000 端口
4. 在飞书应用配置中填入服务器的公网地址

## 4. 在飞书应用中配置 Webhook

访问飞书开放平台：https://open.feishu.cn/app

1. 找到应用 `cli_a930d17fd3b9dbce`
2. 进入"机器人"或"事件与回调"配置
3. 配置 Webhook URL：
   - **测试环境**：`http://localhost:3000`（需要内网穿透）
   - **生产环境**：`https://your-domain.com`

4. 订阅事件：
   - `im.message.receive_v1`（接收消息事件）

5. 设置加密密钥（可选）

## 5. 测试机器人

### 在飞书中发送命令

1. 找到机器人（应该在"应用"中）
2. 发送测试消息：

```
/help
```

预期返回帮助信息。

### 其他命令

```
/help                              # 显示帮助
/news TCL电视                      # 查询竞品资讯
/news TCL电视 product             # 查询特定维度
/compare TCL电视 创维电视         # 对标分析
/trend business                    # 行业趋势
/subscribe                         # 订阅管理
```

## 6. 后续工作

### Phase 2：新闻爬虫集成
- [ ] 集成新闻源（36氪、虎嗅、界面新闻等）
- [ ] 实现关键词自动抓取
- [ ] 存储到飞书多维表格

### Phase 3：AI 分析功能
- [ ] 集成 Claude API 进行资讯摘要
- [ ] 自动对标分析
- [ ] 趋势识别

### Phase 4：定时推送
- [ ] 每日 9:00 自动推送摘要
- [ ] 每周一 10:00 推送行业趋势

### Phase 5：前端界面
- [ ] 飞书多维表格 UI
- [ ] 用户订阅管理

## 7. 常见问题

### Q: 机器人收不到消息怎么办？
**A:** 检查：
1. Webhook URL 是否正确配置
2. 飞书应用是否订阅了 `im.message.receive_v1` 事件
3. 防火墙是否允许飞书的 IP 访问
4. 检查 `npm run dev` 的日志

### Q: 如何获得飞书多维表格的权限？
**A:** 在 `.feishu/acc.json` 中配置权限，或通过飞书应用管理后台配置。

### Q: 怎样保持机器人持续运行？
**A:** 使用 pm2 或 screen：
```bash
npm install -g pm2
pm2 start dist/index.js --name opencode-bot
pm2 startup
pm2 save
```

## 快速开始命令

```bash
# 进入项目
cd ~/opencode-news-bot

# 安装依赖（已完成）
npm install

# 编译代码（已完成）
npm run build

# 本地开发（会自动重启）
npm run dev

# 生产运行
npm start
```

现在可以开始测试了！🚀
