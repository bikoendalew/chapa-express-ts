import axios from "axios";
import { chapaConfig } from "../config/chapa.config";
import {
  InitializePaymentDto,
  ChapaInitResponse,
  ChapaVerifyResponse,
} from "../types/chapa.types";

const chapaClient = axios.create({
  baseURL: chapaConfig.baseUrl,
  headers: {
    Authorization: `Bearer ${chapaConfig.secretKey}`,
    "Content-Type": "application/json",
  },
});

export async function initializePayment(
  data: InitializePaymentDto
): Promise<ChapaInitResponse> {
  const response = await chapaClient.post<ChapaInitResponse>(
    "/transaction/initialize",
    data
  );
  return response.data;
}

export async function verifyPayment(
  tx_ref: string
): Promise<ChapaVerifyResponse> {
  const response = await chapaClient.get<ChapaVerifyResponse>(
    `/transaction/verify/${tx_ref}`
  );
  return response.data;
}
