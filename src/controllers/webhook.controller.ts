import { Request, Response } from "express";
import { WebhookPayload } from "../types/chapa.types";

export function handleWebhook(req: Request, res: Response): void {
  const payload = req.body as WebhookPayload;

  switch (payload.status) {
    case "success":
      console.log(`Payment succeeded: ${payload.tx_ref}`);
      break;
    case "failed":
      console.log(`Payment failed: ${payload.tx_ref}`);
      break;
    default:
      console.log(`Unknown payment status: ${payload.status}`);
  }

  res.status(200).json({ received: true });
}
