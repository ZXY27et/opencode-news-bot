import http from 'http';

console.log('\n🔍 飞书机器人配置检查\n');

// 检查 1: 本地机器人是否运行
console.log('检查 1️⃣ : 本地机器人连接...');
const req = http.get('http://localhost:3000', (res) => {
  if (res.statusCode === 404) {
    console.log('✅ 本地机器人正在运行！\n');
  } else {
    console.log('⚠️  本地机器人返回意外状态码:', res.statusCode, '\n');
  }

  // 检查 2: 检查环境变量
  console.log('检查 2️⃣ : 环境变量配置...');
  if (process.env.FEISHU_APP_ID && process.env.FEISHU_APP_SECRET) {
    console.log('✅ FEISHU_APP_ID:', process.env.FEISHU_APP_ID);
    console.log('✅ FEISHU_APP_SECRET: ***');
    console.log('');

    // 检查 3: 文件完整性
    console.log('检查 3️⃣ : 项目文件完整性...');
    const fs = require('fs');
    const files = [
      'dist/index.js',
      'dist/feishu/client.js',
      'dist/commands/handler.js',
      'config/keywords.json',
      '.env',
    ];
    let allExists = true;
    files.forEach((file) => {
      if (fs.existsSync(file)) {
        console.log('✅', file);
      } else {
        console.log('❌', file, '不存在');
        allExists = false;
      }
    });

    if (allExists) {
      console.log('\n✅ 所有文件完整！\n');

      console.log('🎯 下一步：\n');
      console.log('1️⃣ 在另一个终端运行: ngrok http 3000');
      console.log('2️⃣ 复制 ngrok 输出的 URL (https://xxxx.ngrok.io)');
      console.log('3️⃣ 在飞书应用中配置 Webhook URL');
      console.log('4️⃣ 在飞书中给机器人发送 /help\n');
    } else {
      console.log('\n❌ 缺少必要文件，请运行: npm run build\n');
    }
  } else {
    console.log('❌ 缺少环境变量！请确保 .env 文件已配置\n');
  }

  process.exit(0);
});

req.on('error', (error) => {
  console.log('❌ 本地机器人未运行\n');
  console.log('请先在另一个终端运行: cd ~/opencode-news-bot && npm run dev\n');
  process.exit(1);
});

req.setTimeout(3000);
