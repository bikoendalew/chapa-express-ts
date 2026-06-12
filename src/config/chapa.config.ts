import dotenv from "dotenv";

dotenv.config();

if (!process.env.CHAPA_SECRET_KEY) {
  throw new Error("CHAPA_SECRET_KEY is not defined in environment variables");
}

export const chapaConfig = {
  secretKey: process.env.CHAPA_SECRET_KEY,
  baseUrl: "https://api.chapa.co/v1",
  webhookSecret: process.env.CHAPA_WEBHOOK_SECRET ?? "",
};
