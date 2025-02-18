// CommunityChatSocketService.js
import { io } from 'socket.io-client';

class CommunityChatSocketService {
  static instance = null;

  constructor() {
    if (!CommunityChatSocketService.instance) {
      CommunityChatSocketService.instance = this;
      this.socket = null;
    }
    return CommunityChatSocketService.instance;
  }

  initializeSocket(uri, queryParams = {}) {
    if (!this.socket) {
      this.socket = io(uri, {
        transports: ['websocket'],
        query: queryParams,
      });
      console.log("CommunityChat Socket initialized and connected");
    }
  }

  disconnectSocket() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      console.log("CommunityChat Socket disconnected");
    }
  }

  getSocket() {
    return this.socket;
  }
}

export default new CommunityChatSocketService();
