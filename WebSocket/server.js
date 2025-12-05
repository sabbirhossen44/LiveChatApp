import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8081 });

wss.on('connection', ws => {
    console.log("Client connected");

    ws.on('message', message => {
        const data = message.toString();
        console.log("Received:", data);

        // broadcast to all users
        wss.clients.forEach(client => {
            if (client.readyState === 1) {
                client.send(data);
            }
        });
    });

    ws.on('close', () => {
        console.log("Client disconnected");
    });
});

console.log("WebSocket server running on port 8081");
