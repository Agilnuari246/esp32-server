import express from "express";
import { WebSocketServer } from "ws";

const app = express();
const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

const wss = new WebSocketServer({ server });

let esp32Socket = null;
let browserSocket = null;

wss.on("connection", (ws) => {
  ws.on("message", (message) => {
    const msg = message.toString();

    if (msg === "ESP32") esp32Socket = ws;
    else if (msg === "BROWSER") browserSocket = ws;
    else if (ws === browserSocket && esp32Socket) esp32Socket.send(msg);
    else if (ws === esp32Socket && browserSocket) browserSocket.send(msg);
  });

  ws.on("close", () => {
    if (ws === esp32Socket) esp32Socket = null;
    if (ws === browserSocket) browserSocket = null;
  });
});
