import { Router } from "express";
import {
  handleInitializePayment,
  handleVerifyPayment,
  handleCallback,
  handleReturn,
} from "../controllers/payment.controller";
import { verifyWebhookSignature } from "../middleware/webhook.middleware";
import { handleWebhook } from "../controllers/webhook.controller";

const router = Router();

router.post("/initialize", handleInitializePayment);
router.get("/verify/:tx_ref", handleVerifyPayment);
router.get("/callback", handleCallback);
router.get("/return", handleReturn);
router.post("/webhook", verifyWebhookSignature, handleWebhook);

export default router;
