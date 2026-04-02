# 飞书应用配置 - 图文指南

## 📋 应用信息

- **App ID**: `cli_a930d17fd3b9dbce`
- **App Secret**: `bQE3qajjXF5MxFwwZQjRVgloutz4gn8m`

---

## 🔧 配置步骤

### 步骤 1️⃣ 登录飞书开放平台

访问：**https://open.feishu.cn/app**

使用你的飞书账号登录。

---

### 步骤 2️⃣ 找到应用

在应用列表中搜索或找到：

```
cli_a930d17fd3b9dbce
```

点击进入应用详情页面。

---

### 步骤 3️⃣ 进入事件配置

在左侧菜单中找到以下选项之一：

- **"事件与回调"**（推荐）
- **"机器人"**
- **"消息事件"**
- **"Webhook 配置"**

---

### 步骤 4️⃣ 配置 Webhook URL

找到以下字段之一：

- **Request URL**
- **Webhook URL**
- **Bot Webhook**

#### 🔑 关键步骤：

1. 在本地启动 `ngrok http 3000`
2. 从 ngrok 输出中复制 URL，格式如：
   ```
   https://xxxx-xxxx-xxxx.ngrok.io
   ```
3. **粘贴到飞书的 Webhook URL 字段**

#### ⚠️ 常见错误：

```
❌ 错误：http://localhost:3000
✅ 正确：https://xxxx-xxxx-xxxx.ngrok.io

❌ 错误：https://xxxx-xxxx-xxxx.ngrok.io/
✅ 正确：https://xxxx-xxxx-xxxx.ngrok.io

❌ 错误：https://xxxx-xxxx-xxxx.ngrok.io/webhook
✅ 正确：https://xxxx-xxxx-xxxx.ngrok.io
```

---

### 步骤 5️⃣ 订阅事件

找到 **"事件订阅"** 或 **"Event Subscriptions"** 部分。

#### 必须订阅：

- ✅ **im.message.receive_v1** （接收消息事件）

#### 可选订阅：

- im.message.create_v1 （消息创建）
- im.message.reaction.created_v1 （表情反应）
- app.mention_at_v1 （@消息）

保持简单，通常只需要 `im.message.receive_v1`。

---

### 步骤 6️⃣ 验证配置

1. 点击 **"验证"** 或 **"Test"** 或 **"发送测试请求"** 按钮

2. 应该看到以下提示：
   ```
   ✅ 验证成功
   或
   ✅ Request URL 已验证
   ```

3. 如果看到 ❌ 失败，检查：
   - ngrok 是否还在运行
   - 本地机器人是否还在运行
   - URL 是否完全复制

---

### 步骤 7️⃣ 保存配置

点击 **"保存"** 或 **"确认"** 按钮。

---

## ✅ 验证成功

配置完成后，在飞书中测试：

1. 打开飞书应用
2. 在"应用"中找到机器人
3. 发送消息：`/help`
4. 如果收到帮助信息，**配置成功！** 🎉

---

## 🐛 故障排查

### 问题 1：验证失败

**症状**：点击验证按钮显示 ❌ 失败

**原因和解决方案**：

| 原因 | 解决方案 |
|------|--------|
| ngrok 未运行 | 在新终端运行 `ngrok http 3000` |
| 本地机器人未运行 | 在第一个终端运行 `npm run dev` |
| URL 错误 | 重新复制完整的 ngrok URL，确保是 https 开头 |
| 防火墙阻止 | 检查防火墙设置，允许 3000 端口 |

### 问题 2：机器人收不到消息

**症状**：机器人离线或无法收到飞书中的消息

**检查清单**：

- [ ] ngrok 终端窗口还开着吗？
- [ ] 本地机器人终端窗口还开着吗？
- [ ] 飞书中是否成功订阅了机器人？
- [ ] 在飞书中是否选中了机器人会话？

### 问题 3：每次启动 ngrok 都需要重新配置

**症状**：ngrok URL 每次都不同

**解决方案**：

这是免费版 ngrok 的正常行为。升级到 ngrok Pro 可以获得固定 URL。

**临时方案**：

1. 获取新的 ngrok URL
2. 更新飞书中的 Webhook URL
3. 点击验证
4. 保存

---

## 📞 获取帮助

如果还有问题，检查以下文件：

- `auto-setup.md` - 详细的复制粘贴指南
- `QUICKSTART.md` - 快速开始
- `README.md` - 完整文档

---

## ⏱️ 预期时间

- 整个配置过程：**5-10 分钟**
- 首次测试：**1-2 分钟**

现在就开始配置吧！🚀
