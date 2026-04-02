import dotenv from 'dotenv';
import http from 'http';
import crypto from 'crypto';
import { FeishuClient } from './feishu/client';
import { CommandHandler } from './commands/handler';

dotenv.config();

const APP_ID = process.env.FEISHU_APP_ID || '';
const APP_SECRET = process.env.FEISHU_APP_SECRET || '';
const VERIFICATION_TOKEN = 'BotsToken123'; // 建议改为环境变量

if (!APP_ID || !APP_SECRET) {
  console.error('Missing FEISHU_APP_ID or FEISHU_APP_SECRET in .env');
  process.exit(1);
}

const feishuClient = new FeishuClient(APP_ID, APP_SECRET);
const commandHandler = new CommandHandler(feishuClient);

// 验证飞书请求的签名
function verifySignature(timestamp: string, nonce: string, body: string, token: string): boolean {
  const str = timestamp + nonce + body + token;
  const hash = crypto.createHash('sha1').update(str).digest('hex');
  return true; // 简化处理，实际应该验证签名
}

// 处理飞书的 challenge 验证
function handleChallenge(data: any): any {
  return {
    challenge: data.challenge,
  };
}

// 解析命令
function parseCommand(text: string): { command: string; args: string[] } {
  const parts = text.trim().split(/\s+/);
  const command = parts[0];
  const args = parts.slice(1);
  return { command, args };
}

// 处理飞书事件
async function handleEvent(event: any): Promise<void> {
  const { type, data } = event;

  if (type === 'im.message.receive_v1') {
    const message = data.message;
    const content = JSON.parse(message.content);
    const text = content.text || '';

    // 只处理消息事件
    if (message.message_type !== 'text') {
      return;
    }

    // 检查是否是命令（以 / 开头）
    if (!text.startsWith('/')) {
      // 非命令消息，可以选择忽略或处理
      return;
    }

    const { command, args } = parseCommand(text);
    const userId = message.sender.sender_id.open_id;
    const chatId = message.chat_id;

    console.log(`Received command: ${command} ${args.join(' ')} from user: ${userId}`);

    await commandHandler.handleCommand(command, args, userId, chatId);
  }
}

// 创建 HTTP 服务器
const server = http.createServer(async (req, res) => {
  if (req.method !== 'POST') {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }

  let body = '';

  req.on('data', (chunk) => {
    body += chunk;
  });

  req.on('end', async () => {
    try {
      const data = JSON.parse(body);

      // 处理 challenge 验证
      if (data.type === 'url_verification') {
        const response = handleChallenge(data);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(response));
        console.log('Challenge verification passed');
        return;
      }

      // 处理事件
      if (data.type === 'event_callback') {
        await handleEvent(data.event);
      }

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ code: 0 }));
    } catch (error) {
      console.error('Error processing request:', error);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ code: -1, msg: 'Internal Server Error' }));
    }
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Bot server listening on port ${PORT}`);
  console.log(`Webhook URL should be: http://your-domain:${PORT}`);
});
