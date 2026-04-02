import dotenv from 'dotenv';
import { FeishuClient } from './src/feishu/client';

dotenv.config();

async function testConnection() {
  const appId = process.env.FEISHU_APP_ID;
  const appSecret = process.env.FEISHU_APP_SECRET;

  if (!appId || !appSecret) {
    console.error('❌ 错误：缺少 FEISHU_APP_ID 或 FEISHU_APP_SECRET');
    process.exit(1);
  }

  console.log('🔍 测试飞书连接...\n');
  console.log(`App ID: ${appId}`);
  console.log(`App Secret: ${appSecret.substring(0, 5)}...`);
  console.log('');

  const client = new FeishuClient(appId, appSecret);

  try {
    console.log('📡 正在获取 Tenant Access Token...');
    const token = await client.getTenantAccessToken();
    console.log('✅ 成功获取 Token!');
    console.log(`Token (前 20 位): ${token.substring(0, 20)}...\n`);

    console.log('✅ 飞书连接测试成功！');
    console.log('\n✨ 现在可以启动机器人了：');
    console.log('   npm run dev');
  } catch (error: any) {
    console.error('❌ 连接失败：', error.message || error);
    if (error.response?.data) {
      console.error('错误详情：', error.response.data);
    }
    process.exit(1);
  }
}

testConnection();
