/* Emberveil — Network System (stub for compatibility) */
const Network = {
  connected: false,
  isHost: false,
  ws: null,
  players: [],

  connect(url) {
    try {
      this.ws = new WebSocket(url);
      
      this.ws.onopen = () => {
        this.connected = true;
        Console.log('Connected to server.');
      };
      
      this.ws.onmessage = (event) => {
        const msg = Protocol.decode(event.data);
        if (msg) {
          this.handleMessage(msg);
        }
      };
      
      this.ws.onclose = () => {
        this.connected = false;
        Console.log('Disconnected from server.');
      };
      
      this.ws.onerror = (err) => {
        Console.error('Connection error.');
      };
    } catch (e) {
      Console.error('Failed to connect: ' + e.message);
    }
  },

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.connected = false;
  },

  send(type, data) {
    if (this.ws && this.connected) {
      this.ws.send(Protocol.encode(type, data));
    }
  },

  handleMessage(msg) {
    switch (msg.type) {
      case Protocol.MSG_TYPES.PLAYER_STATE:
        // Update other players
        break;
      case Protocol.MSG_TYPES.ENEMY_STATE:
        // Sync enemy state
        break;
      case Protocol.MSG_TYPES.CHAT_MESSAGE:
        Console.log(`[Chat] ${msg.data}`);
        break;
    }
  },

  joinGame(url) {
    this.connect(url);
  },

  hostGame(port = CONFIG.NET_PORT) {
    this.isHost = true;
    Console.log(`Hosting game on port ${port}...`);
    // Server handles actual hosting
  }
};
