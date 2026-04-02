require('dotenv').config();
const http = require('http');
const axios = require('axios');

const APP_ID = process.env.FEISHU_APP_ID || '';
const APP_SECRET = process.env.FEISHU_APP_SECRET || '';
const PORT = process.env.PORT || 3000;

if (!APP_ID || !APP_SECRET) {
  console.error('Missing FEISHU_APP_ID or FEISHU_APP_SECRET in .env');
  process.exit(1);
}

let tenantAccessToken = '';
let tokenExpireTime = 0;

async function getTenantAccessToken() {
  if (tenantAccessToken && Date.now() < tokenExpireTime) {
    return tenantAccessToken;
  }

  try {
    const response = await axios.post('https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal', {
      app_id: APP_ID,
      app_secret: APP_SECRET,
    });

    tenantAccessToken = response.data.tenant_access_token;
    tokenExpireTime = Date.now() + (response.data.expire - 300) * 1000;
    return tenantAccessToken;
  } catch (error) {
    console.error('Failed to get tenant access token:', error.message);
    throw error;
  }
}

async function sendTextMessage(receiveId, text, receiveIdType = 'open_id') {
  try {
    const token = await getTenantAccessToken();
    const response = await axios.post(
      `https://open.feishu.cn/open-apis/im/v1/messages?receive_id_type=${receiveIdType}`,
      {
        receive_id: receiveId,
        content: JSON.stringify({ text }),
        msg_type: 'text',
      },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Failed to send message:', error.message);
  }
}

async function handleCommand(command, args, userId, chatId) {
  const receiveId = chatId || userId;
  const receiveIdType = chatId ? 'chat_id' : 'open_id';

  let response = '';

  switch (command) {
    case '/help':
      response = `
📚 **opencode 资讯机器人帮助**

**可用命令：**
1️⃣ **/help** - 显示此帮助信息
2️⃣ **/news <竞品>** - 查询竞品资讯
3️⃣ **/compare <竞品1> <竞品2>** - 对标分析
4️⃣ **/trend <维度>** - 行业趋势分析

**支持竞品（国内）：**
• TCL电视
• 创维电视
• 海信电视
• 华为电视
• 海尔电视

**支持竞品（国际）：**
• YouTube Kids
• Kidoodle
• VIDAA Kids

**关注维度：**
• business - 商业化
• product - 产品功能
• market - 市场动态
• content - 内容生态
• safety - 家长控制
      `;
      break;
    case '/news':
      if (args.length === 0) {
        response = '请指定竞品名称。例如：/news TCL电视';
      } else {
        const competitor = args[0];
        const dimension = args[1] || 'all';
        response = `📰 ${competitor} 相关资讯\n\n维度：${dimension === 'all' ? '全部' : dimension}\n\n暂无数据（待集成新闻源）`;
      }
      break;
    case '/compare':
      if (args.length < 2) {
        response = '请指定两个竞品进行对比。例如：/compare TCL电视 创维电视';
      } else {
        response = `🔄 ${args[0]} vs ${args[1]} 对标分析\n\n暂无数据（待集成新闻源）`;
      }
      break;
    case '/trend':
      if (args.length === 0) {
        response = '请指定维度。例如：/trend business';
      } else {
        response = `📈 ${args[0]} 行业趋势分析\n\n暂无数据（待集成新闻源）`;
      }
      break;
    default:
      response = '不识别的命令，请输入 /help 查看帮助';
  }

  await sendTextMessage(receiveId, response, receiveIdType);
}

const server = http.createServer(async (req, res) => {
  console.log(`${req.method} ${req.url}`);

  if (req.method === 'GET') {
    res.writeHead(200);
    res.end('Bot is running');
    return;
  }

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
      console.log('Received body:', body.substring(0, 200));

      const data = JSON.parse(body);
      console.log('Parsed data type:', data.type);

      // 处理 challenge 验证
      if (data.type === 'url_verification') {
        console.log('Responding to challenge:', data.challenge);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ challenge: data.challenge }));
        console.log('✅ Challenge verification passed');
        return;
      }

      // 处理事件
      if (data.type === 'event_callback') {
        const event = data.event;
        if (event.type === 'im.message.receive_v1') {
          const message = event.message;
          const content = JSON.parse(message.content);
          const text = content.text || '';

          if (message.message_type !== 'text' || !text.startsWith('/')) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ code: 0 }));
            return;
          }

          const parts = text.trim().split(/\s+/);
          const command = parts[0];
          const args = parts.slice(1);
          const userId = message.sender.sender_id.open_id;
          const chatId = message.chat_id;

          console.log(`Received command: ${command} ${args.join(' ')} from user: ${userId}`);

          await handleCommand(command, args, userId, chatId);
        }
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

server.listen(PORT, () => {
  console.log(`✅ Bot server listening on port ${PORT}`);
  console.log(`🔗 Webhook URL should be: http://your-domain:${PORT}`);
});
