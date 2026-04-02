# Railway 部署指南（5 分钟）

## 前提条件

✅ GitHub 账号已创建（邮箱：zxy39361@gmail.com）

## 部署步骤

### 第 1 步：上传代码到 GitHub

我已经帮你初始化了 git，现在需要上传到你的 GitHub。

**在本地终端运行：**

```bash
cd ~/opencode-news-bot

# 添加 GitHub 远程仓库
git remote add origin https://github.com/zxy39361/opencode-news-bot.git
git branch -M main
git push -u origin main
```

系统会要求输入凭证：
- 用户名：`zxy39361`
- 密码：使用 **Personal Access Token**（不是密码！）

**获取 Personal Access Token：**

1. 访问：https://github.com/settings/tokens
2. 点击 "Generate new token" → "Generate new token (classic)"
3. 勾选 `repo` 权限
4. 点击 "Generate token"
5. 复制显示的 token
6. 粘贴到上面的"密码"提示

### 第 2 步：访问 Railway

1. 打开：https://railway.app
2. 点击 "Start a New Project"
3. 选择 "Deploy from GitHub repo"

### 第 3 步：连接 GitHub

1. 点击 "Connect GitHub"
2. 授权 Railway 访问你的 GitHub
3. 选择仓库 `opencode-news-bot`

### 第 4 步：配置环境变量

Railway 会自动开始部署。在部署过程中或部署后：

1. 进入 Project Settings
2. 找到 "Variables" 或 "Environment"
3. 添加以下环境变量：

```
FEISHU_APP_ID=cli_a930d17fd3b9dbce
FEISHU_APP_SECRET=bQE3qajjXF5MxFwwZQjRVgloutz4gn8m
PORT=3000
```

### 第 5 步：等待部署完成

Railway 会自动：
- 安装依赖（`npm install`）
- 编译代码（`npm run build`）
- 启动服务

**部署完成后，你会看到一个公网 URL，格式如：**

```
https://opencode-news-bot-production.up.railway.app
```

### 第 6 步：配置飞书 Webhook

1. 打开飞书开放平台：https://open.feishu.cn/app
2. 找到应用 `cli_a930d17fd3b9dbce`
3. 进入"事件与回调"设置
4. 在 Webhook URL 字段粘贴 Railway 给你的 URL
5. 点击验证 → 应该看到 ✅ 成功
6. 保存

### 第 7 步：测试机器人

在飞书中给机器人发送：

```
/help
```

如果收到帮助信息，**成功了！** 🎉

---

## 常见问题

### Q: GitHub 上传失败

**A: 使用 Personal Access Token 而不是密码**

生成 token：https://github.com/settings/tokens

### Q: Railway 部署失败

**A: 检查日志**

在 Railway 的 Deployments 中查看日志，通常是环境变量或依赖问题。

### Q: 飞书验证失败

**A: 检查**

1. Railway 部署是否完成
2. URL 是否完全正确
3. 本地机器人是否还在运行（不需要了）

---

## 下一步

部署完成后，你的机器人就可以在飞书中使用了！

后续功能：
- [ ] 集成新闻爬虫
- [ ] 集成 Claude API
- [ ] 飞书多维表格
- [ ] 定时推送

---

**现在就开始吧！** 1️⃣ 先上传代码到 GitHub
