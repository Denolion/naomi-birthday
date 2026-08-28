import { siteConfig } from '@/config/siteConfig';

// ============================================================
// PAYSTACK PAYMENT SERVICE
// ============================================================
//
// SECURITY MODEL
// ----------------
// Paystack provides TWO keys:
//   1. PUBLIC key  -> safe to expose in frontend code (VITE_PAYSTACK_PUBLIC_KEY)
//   2. SECRET key  -> MUST NEVER be in frontend code. Keep it server-side only.
//
// This frontend service ONLY uses the public key to open the Paystack
// inline checkout popup. The actual transaction initialization (which
// requires the SECRET key) must happen on your backend / serverless function.
//
// ============================================================
// HOW TO CONNECT YOUR PAYSTACK ACCOUNT
// ============================================================
//
// 1. Sign in at https://dashboard.paystack.com
// 2. Go to Settings -> API Keys & Webhooks
// 3. Copy your PUBLIC key (starts with "pk_")
// 4. Create a `.env` file (copy from .env.example) and add:
//      VITE_PAYSTACK_PUBLIC_KEY=your_public_key_here
// 5. Deploy a serverless function (e.g. Vercel/Netlify function) that:
//      - Receives the gift details (email, amount, name)
//      - Calls Paystack's /transaction/initialize endpoint using your SECRET key
//        (stored as an environment variable: PAYSTACK_SECRET_KEY)
//      - Returns the Paystack access_token / authorization_url
//    See the README for a full example.
//
// ============================================================

export interface GiftPaymentDetails {
  name: string;
  email: string;
  amount: number; // in major currency units (e.g. KES)
  message?: string;
}

export interface PaystackInitResult {
  reference: string;
  status: 'success' | 'cancelled' | 'failed';
}

function loadPaystackScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') return reject(new Error('No window'));
    const w = window as unknown as { PaystackPop?: unknown };
    if (w.PaystackPop) return resolve();

    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v1/inline.min.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Paystack script'));
    document.head.appendChild(script);
  });
}

/**
 * Opens the Paystack inline checkout for a gift payment.
 *
 * NOTE: In a production setup you should first call your backend to
 * initialize the transaction and receive a reference, then pass that
 * reference here. This client-side helper creates a local reference as a
 * starting point so the flow works before your backend is connected.
 */
export async function initializeGiftPayment(
  details: GiftPaymentDetails,
): Promise<PaystackInitResult> {
  const publicKey = siteConfig.paystack.publicKey;
  if (!publicKey) {
    throw new Error(
      'Paystack public key is not configured. Set VITE_PAYSTACK_PUBLIC_KEY in your .env file.',
    );
  }

  if (!details.email || details.amount <= 0) {
    throw new Error('A valid email and amount are required to start payment.');
  }

  await loadPaystackScript();

  return new Promise<PaystackInitResult>((resolve, reject) => {
    const w = window as unknown as {
      PaystackPop?: {
        setup: (config: Record<string, unknown>) => { openIframe: () => void };
      };
    };
    if (!w.PaystackPop) {
      reject(new Error('Paystack SDK failed to load.'));
      return;
    }

    const reference = `naomi-gift-${Date.now()}-${Math.floor(Math.random() * 1000000)}`;
    const amountKobo = Math.round(details.amount * 100); // Paystack expects minor units

    const handler = w.PaystackPop.setup({
      key: publicKey,
      email: details.email,
      amount: amountKobo,
      currency: siteConfig.paystack.currency,
      ref: reference,
      metadata: {
        custom_fields: [
          { display_name: 'Sender Name', variable_name: 'sender_name', value: details.name },
          { display_name: 'Gift Message', variable_name: 'gift_message', value: details.message ?? '' },
        ],
      },
      callback: () => {
        // NOTE: Do NOT trust this callback alone in production.
        // Always verify the transaction on your backend using the SECRET key
        // (Paystack's /transaction/verify endpoint) before confirming success.
        resolve({ reference, status: 'success' });
      },
      onclose: () => {
        resolve({ reference, status: 'cancelled' });
      },
    });

    handler.openIframe();
  });
}
