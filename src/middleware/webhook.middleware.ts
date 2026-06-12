import { Request, Response, NextFunction } from "express";
import crypto from "crypto";
import { chapaConfig } from "../config/chapa.config";

export function verifyWebhookSignature(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const signature = req.headers["x-chapa-signature"] as string;

  if (!signature) {
    res.status(401).json({ message: "Missing webhook signature" });
    return;
  }

  const rawBody = JSON.stringify(req.body);
  const expectedSignature = crypto
    .createHmac("sha256", chapaConfig.webhookSecret)
    .update(rawBody)
    .digest("hex");

  if (signature !== expectedSignature) {
    res.status(401).json({ message: "Invalid webhook signature" });
    return;
  }

  next();
}
