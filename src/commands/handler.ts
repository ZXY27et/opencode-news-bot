import { FeishuClient } from '../feishu/client';
import * as keywords from '../../config/keywords.json';

export class CommandHandler {
  private client: FeishuClient;
  private keywords: any;

  constructor(client: FeishuClient) {
    this.client = client;
    this.keywords = keywords;
  }

  async handleCommand(command: string, args: string[], userId: string, chatId?: string): Promise<void> {
    const receiveId = chatId || userId;
    const receiveIdType = chatId ? 'chat_id' : 'open_id';

    try {
      switch (command) {
        case '/help':
          await this.handleHelp(receiveId, receiveIdType);
          break;
        case '/news':
          await this.handleNews(args, receiveId, receiveIdType);
          break;
        case '/compare':
          await this.handleCompare(args, receiveId, receiveIdType);
          break;
        case '/trend':
          await this.handleTrend(args, receiveId, receiveIdType);
          break;
        case '/subscribe':
          await this.handleSubscribe(args, receiveId, receiveIdType);
          break;
        default:
          await this.client.sendTextMessage(receiveId, '不识别的命令，请输入 /help 查看帮助', receiveIdType);
      }
    } catch (error) {
      console.error('Error handling command:', error);
      await this.client.sendTextMessage(receiveId, '处理命令时出错，请重试', receiveIdType);
    }
  }

  private async handleHelp(receiveId: string, receiveIdType: string): Promise<void> {
    const helpText = `
📚 **opencode 资讯机器人帮助**

**可用命令：**

1️⃣ **/help** - 显示此帮助信息

2️⃣ **/news <竞品> [维度]** - 查询竞品资讯
   例如：/news TCL电视 或 /news TCL电视 product

3️⃣ **/compare <竞品1> <竞品2>** - 对标分析
   例如：/compare TCL电视 创维电视

4️⃣ **/trend <维度>** - 行业趋势分析
   例如：/trend business

5️⃣ **/subscribe** - 订阅设置

**支持的竞品（国内）：**
${this.keywords.competitors.domestic.map((c: any) => `• ${c.name}`).join('\n')}

**支持的竞品（国际）：**
${this.keywords.competitors.international.map((c: any) => `• ${c.name}`).join('\n')}

**关注维度：**
${Object.entries(this.keywords.dimensions).map(([key, val]: any) => `• ${val.name} (${key})`).join('\n')}
    `;
    await this.client.sendTextMessage(receiveId, helpText, receiveIdType);
  }

  private async handleNews(args: string[], receiveId: string, receiveIdType: string): Promise<void> {
    if (args.length === 0) {
      await this.client.sendTextMessage(receiveId, '请指定竞品名称。例如：/news TCL电视', receiveIdType);
      return;
    }

    const competitor = args[0];
    const dimension = args[1] || 'all';

    const response = `
📰 **${competitor} 相关资讯**

维度：${dimension === 'all' ? '全部' : this.keywords.dimensions[dimension]?.name || '未知'}

暂无数据。此功能需要集成新闻源爬虫。

💡 **后续功能：**
- 集成多个新闻源（36氪、虎嗅、界面新闻等）
- AI 自动摘要和分析
- 实时资讯推送
    `;
    await this.client.sendTextMessage(receiveId, response, receiveIdType);
  }

  private async handleCompare(args: string[], receiveId: string, receiveIdType: string): Promise<void> {
    if (args.length < 2) {
      await this.client.sendTextMessage(receiveId, '请指定两个竞品进行对比。例如：/compare TCL电视 创维电视', receiveIdType);
      return;
    }

    const competitor1 = args[0];
    const competitor2 = args[1];

    const response = `
🔄 **${competitor1} vs ${competitor2} 对标分析**

| 维度 | ${competitor1} | ${competitor2} |
|------|--------|--------|
| 商业化 | - | - |
| 产品功能 | - | - |
| 市场动态 | - | - |
| 内容生态 | - | - |
| 家长控制 | - | - |

💡 对标数据需要集成实际资讯源
    `;
    await this.client.sendTextMessage(receiveId, response, receiveIdType);
  }

  private async handleTrend(args: string[], receiveId: string, receiveIdType: string): Promise<void> {
    if (args.length === 0) {
      await this.client.sendTextMessage(receiveId, '请指定维度。例如：/trend business', receiveIdType);
      return;
    }

    const dimension = args[0];
    const dimensionName = this.keywords.dimensions[dimension]?.name || '未知维度';

    const response = `
📈 **${dimensionName} 行业趋势分析**

暂无数据。此功能需要集成新闻源爬虫和趋势分析引擎。

关键词：${this.keywords.dimensions[dimension]?.keywords.join('、') || 'N/A'}
    `;
    await this.client.sendTextMessage(receiveId, response, receiveIdType);
  }

  private async handleSubscribe(args: string[], receiveId: string, receiveIdType: string): Promise<void> {
    const response = `
📧 **订阅管理**

当前订阅功能在开发中...

可订阅的内容：
• 每日竞品资讯摘要（9:00 AM）
• 每周行业趋势分析（周一 10:00 AM）
• 自定义竞品监控

使用命令：/subscribe enable 或 /subscribe disable
    `;
    await this.client.sendTextMessage(receiveId, response, receiveIdType);
  }
}
