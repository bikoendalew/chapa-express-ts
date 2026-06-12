export interface InitializePaymentDto {
  amount: number;
  currency: "ETB" | "USD";
  email: string;
  first_name: string;
  last_name: string;
  phone_number?: string;
  tx_ref: string;
  callback_url: string;
  return_url: string;
  customization?: {
    title?: string;
    description?: string;
    logo?: string;
  };
}

export interface ChapaInitResponse {
  message: string;
  status: string;
  data: {
    checkout_url: string;
  };
}

export interface ChapaVerifyResponse {
  message: string;
  status: string;
  data: {
    first_name: string;
    last_name: string;
    email: string;
    currency: string;
    amount: string;
    charge: string;
    mode: string;
    method: string;
    type: string;
    status: string;
    reference: string;
    tx_ref: string;
    customization: {
      title: string;
      description: string;
      logo: string | null;
    };
    meta: Record<string, unknown> | null;
    created_at: string;
    updated_at: string;
  };
}

export interface WebhookPayload {
  event: string;
  tx_ref: string;
  status: string;
  [key: string]: unknown;
}
