import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2, X, AlertCircle } from 'lucide-react';
import { initializeGiftPayment } from '@/services/paystack';
import type { GiftItem } from '@/components/GiftSection';

interface GiftModalProps {
  gift: GiftItem | null;
  onClose: () => void;
}

type Status = 'idle' | 'processing' | 'success' | 'error';

export default function GiftModal({ gift, onClose }: GiftModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  if (!gift) return null;

  const validate = (): string | null => {
    if (!name.trim()) return 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'Please enter a valid email.';
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) return 'Please enter a valid gift amount.';
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate();
    if (v) {
      setError(v);
      return;
    }
    setError('');
    setStatus('processing');
    try {
      const result = await initializeGiftPayment({
        name: name.trim(),
        email: email.trim(),
        amount: parseFloat(amount),
        message: message.trim() || undefined,
      });
      if (result.status === 'success') {
        setStatus('success');
      } else if (result.status === 'cancelled') {
        setStatus('idle');
        setError('Payment was cancelled. You can try again.');
      } else {
        setStatus('error');
        setError('Payment failed. Please try again.');
      }
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  const reset = () => {
    setStatus('idle');
    setError('');
    setName('');
    setEmail('');
    setAmount('');
    setMessage('');
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <AnimatePresence>
      {gift && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-rose-950/40 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label="Send a birthday gift"
        >
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-8"
          >
            <button
              onClick={handleClose}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full p-1.5 text-rose-400 transition hover:bg-rose-100"
            >
              <X className="h-5 w-5" />
            </button>

            {status === 'success' ? (
              <div className="flex flex-col items-center py-6 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 12 }}
                  className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-green-100"
                >
                  <CheckCircle2 className="h-12 w-12 text-green-500" />
                </motion.div>
                <h3 className="font-serif text-2xl font-bold text-rose-600">
                  🎉 Gift Sent Successfully!
                </h3>
                <p className="mt-2 text-rose-400">
                  Thank you, {name || 'friend'}! Your gift for Naomi is on its way. 💕
                </p>
                <button
                  onClick={handleClose}
                  className="mt-6 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-6 py-2.5 text-sm font-semibold text-white shadow-md"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="mb-5 text-center">
                  <span className="text-4xl">{gift.emoji}</span>
                  <h3 className="mt-2 font-serif text-xl font-bold text-rose-600">
                    Send a Birthday Gift to Naomi 🎁
                  </h3>
                  <p className="text-sm text-rose-400">{gift.title}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <div>
                    <label htmlFor="gift-name" className="mb-1 block text-sm font-medium text-rose-500">
                      Name
                    </label>
                    <input
                      id="gift-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-rose-200 bg-rose-50/40 px-4 py-2.5 text-rose-700 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-200"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="gift-email" className="mb-1 block text-sm font-medium text-rose-500">
                      Email
                    </label>
                    <input
                      id="gift-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-rose-200 bg-rose-50/40 px-4 py-2.5 text-rose-700 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-200"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="gift-amount" className="mb-1 block text-sm font-medium text-rose-500">
                      Gift Amount (KES)
                    </label>
                    <input
                      id="gift-amount"
                      type="number"
                      min="1"
                      step="1"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full rounded-xl border border-rose-200 bg-rose-50/40 px-4 py-2.5 text-rose-700 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-200"
                      placeholder="500"
                    />
                  </div>
                  <div>
                    <label htmlFor="gift-message" className="mb-1 block text-sm font-medium text-rose-500">
                      Message (optional)
                    </label>
                    <textarea
                      id="gift-message"
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full resize-none rounded-xl border border-rose-200 bg-rose-50/40 px-4 py-2.5 text-rose-700 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-200"
                      placeholder="Happy Birthday Naomi! 💕"
                    />
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'processing'}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-rose-300/40 transition hover:shadow-lg disabled:opacity-60"
                  >
                    {status === 'processing' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Processing...
                      </>
                    ) : (
                      'Continue to Payment'
                    )}
                  </button>
                  <p className="text-center text-xs text-rose-400/70">
                    Secure payment via Paystack
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
