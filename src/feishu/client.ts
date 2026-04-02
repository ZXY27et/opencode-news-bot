import axios, { AxiosInstance } from 'axios';

export class FeishuClient {
  private client: AxiosInstance;
  private appId: string;
  private appSecret: string;
  private tenantAccessToken: string = '';
  private tokenExpireTime: number = 0;

  constructor(appId: string, appSecret: string) {
    this.appId = appId;
    this.appSecret = appSecret;
    this.client = axios.create({
      baseURL: 'https://open.feishu.cn/open-apis',
      timeout: 10000,
    });
  }

  async getTenantAccessToken(): Promise<string> {
    if (this.tenantAccessToken && Date.now() < this.tokenExpireTime) {
      return this.tenantAccessToken;
    }

    try {
      const response = await this.client.post('/auth/v3/tenant_access_token/internal', {
        app_id: this.appId,
        app_secret: this.appSecret,
      });

      this.tenantAccessToken = response.data.tenant_access_token;
      this.tokenExpireTime = Date.now() + (response.data.expire - 300) * 1000;
      return this.tenantAccessToken;
    } catch (error) {
      console.error('Failed to get tenant access token:', error);
      throw error;
    }
  }

  async sendMessage(receiveId: string, content: any, receiveIdType: string = 'open_id'): Promise<any> {
    const token = await this.getTenantAccessToken();

    try {
      const response = await this.client.post(
        '/im/v1/messages?receive_id_type=' + receiveIdType,
        {
          receive_id: receiveId,
          content: JSON.stringify(content),
          msg_type: 'interactive',
        },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error('Failed to send message:', error);
      throw error;
    }
  }

  async sendTextMessage(receiveId: string, text: string, receiveIdType: string = 'open_id'): Promise<any> {
    const token = await this.getTenantAccessToken();

    try {
      const response = await this.client.post(
        '/im/v1/messages?receive_id_type=' + receiveIdType,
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
      console.error('Failed to send text message:', error);
      throw error;
    }
  }
}
