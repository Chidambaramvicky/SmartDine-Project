const API = 'http://localhost:5000/api';

class AIChatService {
  sessionId: string | null = null;

  async startConversation() {
    const res = await fetch(`${API}/aichat/conversation/start`, {
      method: 'POST'
    });
    const data = await res.json();
    this.sessionId = data.data.sessionId;
    return data;
  }

  async sendMessage(message: string) {
    const res = await fetch(`${API}/aichat/message`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: this.sessionId,
        message
      })
    });
    return res.json();
  }
}

export const aiChatService = new AIChatService();
