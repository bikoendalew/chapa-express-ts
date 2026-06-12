import { Request, Response } from "express";
import { initializePayment, verifyPayment } from "../services/chapa.service";
import { generateTxRef } from "../utils/txRef";
import { InitializePaymentDto } from "../types/chapa.types";

export async function handleInitializePayment(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const {
      amount,
      currency = "ETB",
      email,
      first_name,
      last_name,
      phone_number,
      customization,
    } = req.body as Omit<InitializePaymentDto, "tx_ref" | "callback_url" | "return_url">;

    const tx_ref = generateTxRef();

    const payload: InitializePaymentDto = {
      amount,
      currency,
      email,
      first_name,
      last_name,
      phone_number,
      tx_ref,
      callback_url: `${process.env.BASE_URL}/api/payment/callback`,
      return_url: `${process.env.BASE_URL}/api/payment/return`,
      customization,
    };

    const result = await initializePayment(payload);

    res.status(200).json({
      success: true,
      tx_ref,
      checkout_url: result.data.checkout_url,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Payment initialization failed";
    res.status(500).json({ success: false, message });
  }
}

export async function handleVerifyPayment(
  req: Request,
  res: Response
): Promise<void> {
  try {
    const { tx_ref } = req.params;

    if (!tx_ref) {
      res.status(400).json({ success: false, message: "tx_ref is required" });
      return;
    }

    const result = await verifyPayment(tx_ref);

    res.status(200).json({
      success: true,
      status: result.data.status,
      data: result.data,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Payment verification failed";
    res.status(500).json({ success: false, message });
  }
}

export function handleCallback(req: Request, res: Response): void {
  const { tx_ref, status } = req.query;
  res.status(200).json({ received: true, tx_ref, status });
}

export function handleReturn(req: Request, res: Response): void {
  const { tx_ref, status } = req.query;
  res.status(200).json({ message: "Payment complete", tx_ref, status });
}
