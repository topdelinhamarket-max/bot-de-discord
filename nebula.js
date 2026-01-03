import dotenv from "dotenv";
dotenv.config();

export const nebulaConfig = {
  url: "https://nebulagg.com",
  apiKey: process.env.NEBULA_API_KEY
};
