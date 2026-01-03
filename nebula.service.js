import io from "socket.io-client";
import crypto from "crypto";
import { nebulaConfig } from "../config/nebula.js";

function createAuthPacket(apiKey) {
  const timestamp = Date.now();
  const nonce = crypto.randomBytes(16).toString("hex");
  const signature = crypto
    .createHmac("sha256", apiKey)
    .update(nonce)
    .digest("hex");

  const packet = {
    m: 0x4E41,
    "0xa0": apiKey,
    "0xa1": signature,
    "0xa2": timestamp,
    "0xa3": nonce,
    "0xa5": 0x03
  };

  return Buffer.from(JSON.stringify(packet)).toString("base64");
}

export const nebulaSocket = io(nebulaConfig.url, {
  transports: ["websocket"],
  auth: {
    t: createAuthPacket(nebulaConfig.apiKey)
  }
});

nebulaSocket.on("connect", () => {
  console.log("🟢 GM Cloud conectado à NebulaGG");
});

nebulaSocket.on("disconnect", () => {
  console.log("🔴 GM Cloud desconectado da NebulaGG");
});

nebulaSocket.on("state_update", (data) => {
  console.log("📡 Atualização da VM:", data);
});
