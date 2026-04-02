# 内网穿透配置 - ngrok

## 什么是 ngrok？

ngrok 是一个内网穿透工具，可以将本地的 HTTP 服务暴露到公网，让飞书能够访问你本地开发的机器人。

## 安装 ngrok

### macOS

```bash
# 使用 Homebrew
brew install ngrok

# 或者从官网下载
https://ngrok.com/download
```

### Windows

```bash
# 使用 Chocolatey
choco install ngrok

# 或从官网下载
https://ngrok.com/download
```

### Linux

```bash
# 从官网下载或使用包管理器
wget https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-linux-amd64.zip
unzip ngrok-v3-stable-linux-amd64.zip
sudo mv ngrok /usr/local/bin/
```

## 使用 ngrok

### 1. 启动 ngrok

```bash
ngrok http 3000
```

会看到类似的输出：

```
ngrok                                                   (Ctrl+C to quit)

Session Status                online
Account                       your-account@example.com
Version                       3.3.5
Region                        jp (Japan)
Forwarding                    https://xxxx-xxxx-xxxx.ngrok.io -> http://localhost:3000
Connections                   ttl    opn   rt1   rt5   p95
                              0      0     0.00  0.00  0.00
```

### 2. 复制 Webhook URL

从上面的输出中，找到这一行：
```
Forwarding                    https://xxxx-xxxx-xxxx.ngrok.io -> http://localhost:3000
```

复制 `https://xxxx-xxxx-xxxx.ngrok.io` 这个 URL。

### 3. 在飞书中配置

访问飞书开放平台：https://open.feishu.cn/app

1. 进入你的应用 `cli_a930d17fd3b9dbce`
2. 找到"事件与回调"或"机器人"配置
3. 配置 Webhook URL：`https://xxxx-xxxx-xxxx.ngrok.io`
4. 保存

### 4. 在飞书中测试

1. 打开飞书应用
2. 找到机器人
3. 发送消息：`/help`
4. 如果收到回复，说明配置成功！

## 高级用法

### 保存 ngrok 配置

创建 `~/.ngrok2/ngrok.yml` 文件：

```yaml
authtoken: your-auth-token-here
tunnels:
  opencode-bot:
    proto: http
    addr: 3000
    subdomain: opencode-bot
```

然后启动：
```bash
ngrok start opencode-bot
```

### 使用固定域名

如果你有 ngrok Pro 账户，可以使用固定域名：

```bash
ngrok http -subdomain=opencode-bot-prod 3000
```

## 故障排查

### Q: ngrok 启动失败
A: 确保 3000 端口没有被占用

```bash
lsof -i :3000
```

如果被占用，改用其他端口：
```bash
ngrok http 8000
```

### Q: 飞书收不到消息
A: 检查：
1. ngrok 是否还在运行
2. 本地机器人是否在运行（`npm run dev`）
3. Webhook URL 是否正确配置
4. 查看本地机器人的日志

### Q: ngrok 链接时常改变
A: 这是免费版的行为。如果需要固定链接，升级到 Pro 版本。

## 替代方案

如果 ngrok 不可用，可以尝试：

1. **frp** - https://github.com/fatedier/frp
2. **localtunnel** - https://localtunnel.github.io/
3. **公网服务器** - 直接部署到云服务器（推荐生产环境）

## 注意事项

⚠️ **安全提示：**
- ngrok 暴露本地端口，确保机器人代码没有漏洞
- 不要在公网URL中传输敏感信息
- 定期更新 ngrok 和依赖
- 生产环境建议使用私网 ngrok 或自建服务器

## 快速命令

```bash
# 基本启动
ngrok http 3000

# 指定端口
ngrok http 8080

# 带日志
ngrok http 3000 -log stdout

# 查看 ngrok 配置
ngrok config check

# 查看帮助
ngrok help
```

现在可以开始测试了！🚀
