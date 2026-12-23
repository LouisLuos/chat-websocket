import WebSocket, { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

const userClient = new Set<WebSocket>();

wss.on('connection', function connection(ws) {
  userClient.add(ws);
  console.log(`Nova conexão. Usuários conectados: ${userClient.size}`);

  ws.on('message', (data, isBinary) => {
    userClient.forEach((conexao) => {
      if (conexao.readyState === WebSocket.OPEN) {
        conexao.send(data, { binary: isBinary });
      }
    });
  });

  ws.on('close', () => {
    userClient.delete(ws);
    console.log(`Conexão encerrada. Usuários restantes: ${userClient.size}`);
  });

  ws.on('error', (err) => {
    console.error(err.message);
    userClient.delete(ws);
    console.log(`Log de erro, quantidade de usuários restantes: ${userClient.size}`);
  });
});
