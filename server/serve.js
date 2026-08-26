/* Emberveil — Node.js Server for Co-op Multiplayer */
const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');

const PORT = process.argv[2] || 8260;
const MAX_PLAYERS = 32;

// MIME types
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

// HTTP Server
const httpServer = http.createServer((req, res) => {
  let filePath = req.url === '/' ? '/index.html' : req.url;
  filePath = path.join(__dirname, '..', filePath);
  
  const ext = path.extname(filePath);
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  
  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404);
        res.end('File not found');
      } else {
        res.writeHead(500);
        res.end('Server error');
      }
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    }
  });
});

// WebSocket Server for multiplayer
const wss = new WebSocket.Server({ server: httpServer });

// Game state (host-authoritative)
const gameState = {
  players: new Map(),
  enemies: [],
  lastSnapshot: Date.now()
};

let playerIdCounter = 0;

wss.on('connection', (ws) => {
  const playerId = `player_${++playerIdCounter}`;
  
  console.log(`Player connected: ${playerId}`);
  
  // Send welcome message
  ws.send(JSON.stringify({
    type: 'welcome',
    playerId,
    isHost: false
  }));
  
  // Add player to game state
  gameState.players.set(playerId, {
    id: playerId,
    x: 100 + Math.random() * 100,
    y: 100 + Math.random() * 100,
    profession: 'archon',
    colors: {},
    animFrame: 0
  });
  
  ws.on('message', (message) => {
    try {
      const msg = JSON.parse(message);
      
      switch (msg.type) {
        case 'player_state':
          // Update player position/state
          const player = gameState.players.get(playerId);
          if (player && msg.data) {
            Object.assign(player, msg.data);
          }
          
          // Broadcast to other players
          broadcast(JSON.stringify({
            type: 'player_update',
            playerId,
            data: msg.data
          }), ws);
          break;
          
        case 'combat_event':
          // Forward combat events
          broadcast(JSON.stringify({
            type: 'combat_event',
            playerId,
            data: msg.data
          }));
          break;
          
        case 'chat_message':
          // Broadcast chat
          broadcast(JSON.stringify({
            type: 'chat',
            playerId,
            message: msg.message
          }));
          break;
      }
    } catch (e) {
      console.error('Error processing message:', e);
    }
  });
  
  ws.on('close', () => {
    console.log(`Player disconnected: ${playerId}`);
    gameState.players.delete(playerId);
    
    broadcast(JSON.stringify({
      type: 'player_left',
      playerId
    }));
  });
  
  ws.on('error', (err) => {
    console.error(`WebSocket error for ${playerId}:`, err);
  });
});

function broadcast(message, excludeWs = null) {
  wss.clients.forEach((client) => {
    if (client !== excludeWs && client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

// Send game snapshots at configured rate
setInterval(() => {
  if (gameState.players.size > 0) {
    const snapshot = {
      type: 'snapshot',
      timestamp: Date.now(),
      players: Array.from(gameState.players.values()),
      enemies: gameState.enemies
    };
    
    broadcast(JSON.stringify(snapshot));
  }
}, 1000 / CONFIG?.NET_SNAPSHOT_RATE || 9);

// Start server
httpServer.listen(PORT, () => {
  console.log(`\n========================================`);
  console.log(`  EMBERVEIL Server`);
  console.log(`  Version: v${require('./package.json')?.version || '2.7.0'}`);
  console.log(`========================================\n`);
  console.log(`  Server running on:`);
  console.log(`    HTTP:  http://localhost:${PORT}`);
  console.log(`    WS:    ws://localhost:${PORT}\n`);
  console.log(`  To join from another PC, use your LAN IP instead of localhost`);
  console.log(`  Press Ctrl+C to stop the server\n`);
});

process.on('SIGINT', () => {
  console.log('\nShutting down server...');
  httpServer.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });
});
