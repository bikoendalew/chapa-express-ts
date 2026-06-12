# Chapa + Express TypeScript

A complete integration of the [Chapa](https://chapa.co) payment gateway with Express.js and TypeScript.

## Features

- Initialize a payment and get a checkout URL
- Verify a payment by transaction reference
- Handle Chapa webhooks with HMAC signature verification
- Callback and return URL handlers

## Project Structure

```
src/
  config/          # Chapa API configuration
  controllers/     # Request handlers
  middleware/      # Webhook signature verification
  routes/          # Express route definitions
  services/        # Chapa API calls (axios)
  types/           # TypeScript interfaces
  utils/           # Transaction reference generator
  index.ts         # App entry point
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/chapa-express-typescript.git
cd chapa-express-typescript
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

```bash
cp .env.example .env
```

Fill in your values in `.env`:

| Variable               | Description                                      |
|------------------------|--------------------------------------------------|
| `PORT`                 | Port the server listens on (default: 3000)       |
| `BASE_URL`             | Your server's public base URL                    |
| `CHAPA_SECRET_KEY`     | Your Chapa secret key from the dashboard         |
| `CHAPA_WEBHOOK_SECRET` | Webhook secret set in your Chapa dashboard       |

### 4. Run in development

```bash
npm run dev
```

### 5. Build and run in production

```bash
npm run build
npm start
```

## API Endpoints

### Initialize Payment

```
POST /api/payment/initialize
```

Request body:

```json
{
  "amount": 100,
  "currency": "ETB",
  "email": "user@example.com",
  "first_name": "Abebe",
  "last_name": "Bikila",
  "phone_number": "0911000000",
  "customization": {
    "title": "Order Payment",
    "description": "Payment for order #123"
  }
}
```

Response:

```json
{
  "success": true,
  "tx_ref": "TX-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
  "checkout_url": "https://checkout.chapa.co/checkout/payment/..."
}
```

### Verify Payment

```
GET /api/payment/verify/:tx_ref
```

Response:

```json
{
  "success": true,
  "status": "success",
  "data": { ... }
}
```

### Webhook

```
POST /api/payment/webhook
```

Chapa sends a POST request to this endpoint after a payment event. The middleware verifies the `x-chapa-signature` header using HMAC-SHA256 before processing.

Set your webhook URL in the Chapa dashboard to:

```
https://your-domain.com/api/payment/webhook
```

## How It Works

1. Your frontend calls `POST /api/payment/initialize` with customer and amount details.
2. The server generates a unique `tx_ref`, calls the Chapa API, and returns a `checkout_url`.
3. The user completes payment on the Chapa checkout page.
4. Chapa redirects the user to your `return_url` and calls your `callback_url`.
5. Chapa also sends a webhook event to `/api/payment/webhook`.
6. Call `GET /api/payment/verify/:tx_ref` to confirm the final payment status.

## License

MIT
