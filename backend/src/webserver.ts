import WebSocket, { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', function connection(ws) {
  ws.on('error', console.error);

  ws.on('message', (data, isBinary) =>  {
    if (ws.readyState === WebSocket.OPEN) {
        ws.send(data, {binary: isBinary})
    }

      
    });
  });
