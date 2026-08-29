import { siteConfig } from '@/config/siteConfig';

export interface GiftPaymentDetails {
  name: string;
  email: string;
  amount: number;
  message?: string;
}

export interface PaystackInitResult {
  reference: string;
  status: 'success' | 'cancelled' | 'failed';
}

function loadPaystackScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('No window'));
      return;
    }

    const w = window as unknown as {
      PaystackPop?: unknown;
    };

    // Already loaded
    if (w.PaystackPop) {
      resolve();
      return;
    }

    // Load Paystack InlineJS V2
    const script = document.createElement('script');
    script.src = 'https://js.paystack.co/v2/inline.js';
    script.async = true;

    script.onload = () => {
      if (w.PaystackPop) {
        resolve();
      } else {
        reject(new Error('Paystack SDK failed to initialize.'));
      }
    };

    script.onerror = () => {
      reject(new Error('Failed to load Paystack script.'));
    };

    document.head.appendChild(script);
  });
}

export async function initializeGiftPayment(
  details: GiftPaymentDetails,
): Promise<PaystackInitResult> {
  const publicKey = siteConfig.paystack.publicKey;

  // Check public key
  if (!publicKey) {
    throw new Error(
      'Paystack public key is not configured. Set VITE_PAYSTACK_PUBLIC_KEY in your .env file.',
    );
  }

  if (!publicKey.startsWith('pk_')) {
    throw new Error('Invalid Paystack public key.');
  }

  // Validate payment details
  if (!details.email || details.amount <= 0) {
    throw new Error(
      'A valid email and amount are required to start payment.',
    );
  }

  // Load Paystack V2
  await loadPaystackScript();

  return new Promise<PaystackInitResult>((resolve, reject) => {
    const w = window as unknown as {
      PaystackPop?: new () => {
        newTransaction: (config: Record<string, unknown>) => void;
      };
    };

    if (!w.PaystackPop) {
      reject(new Error('Paystack SDK failed to load.'));
      return;
    }

    const reference = `naomi-gift-${Date.now()}-${Math.floor(
      Math.random() * 1000000,
    )}`;

    const amountKobo = Math.round(details.amount * 100);

    try {
      const Paystack = w.PaystackPop;
      const paystack = new Paystack();

      paystack.newTransaction({
        key: publicKey,
        email: details.email,
        amount: amountKobo,
        currency: siteConfig.paystack.currency,
        reference,

        firstName: details.name,

        metadata: {
          custom_fields: [
            {
              display_name: 'Sender Name',
              variable_name: 'sender_name',
              value: details.name,
            },
            {
              display_name: 'Gift Message',
              variable_name: 'gift_message',
              value: details.message ?? '',
            },
          ],
        },

        onSuccess: (transaction: { reference?: string }) => {
          resolve({
            reference: transaction.reference ?? reference,
            status: 'success',
          });
        },

        onCancel: () => {
          resolve({
            reference,
            status: 'cancelled',
          });
        },

        onError: () => {
          resolve({
            reference,
            status: 'failed',
          });
        },
      });
    } catch (error) {
      console.error('Paystack error:', error);
      reject(
        new Error('Unable to open Paystack payment window.'),
      );
    }
  });
                         }
