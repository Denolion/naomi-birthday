import { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { MessageCircle, Send, User } from 'lucide-react';
import { useRef } from 'react';
import { siteConfig } from '@/config/siteConfig';

export default function WhatsAppMessage() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [name, setName] = useState('');
  const [message, setMessage] = useState<string>(siteConfig.whatsapp.defaultMessage);

  const buildLink = () => {
    const fullMessage = name.trim()
      ? `${name.trim()} sent you a message:\n\n${message}`
      : message;
    const phone = siteConfig.whatsapp.number.replace(/[^0-9]/g, '');
    return `https://wa.me/${phone}?text=${encodeURIComponent(fullMessage)}`;
  };

  return (
    <section id="whatsapp" ref={ref} className="relative px-4 py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-2xl rounded-3xl border border-white/60 bg-white/70 p-6 shadow-xl shadow-rose-200/40 backdrop-blur sm:p-10"
      >
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-500">
            <MessageCircle className="h-7 w-7" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-rose-600 sm:text-4xl">
            💌 Send Naomi a Message
          </h2>
          <p className="mt-2 text-rose-400">Your message will be sent via WhatsApp</p>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="wa-name" className="mb-1 block text-sm font-medium text-rose-500">
              Your Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-300" />
              <input
                id="wa-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-rose-200 bg-rose-50/40 py-2.5 pl-10 pr-4 text-rose-700 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-200"
                placeholder="Your name"
              />
            </div>
          </div>
          <div>
            <label htmlFor="wa-message" className="mb-1 block text-sm font-medium text-rose-500">
              Your Message
            </label>
            <textarea
              id="wa-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full resize-none rounded-xl border border-rose-200 bg-rose-50/40 px-4 py-2.5 text-rose-700 outline-none transition focus:border-rose-400 focus:ring-2 focus:ring-rose-200"
              placeholder="Write your birthday message..."
            />
          </div>

          {/* Preview */}
          <div className="rounded-2xl border border-rose-100 bg-rose-50/60 p-4">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-rose-400">
              Message Preview
            </p>
            <p className="whitespace-pre-line text-sm text-rose-600">
              {name.trim() ? `${name.trim()} sent you a message:\n\n${message}` : message}
            </p>
          </div>

          <a
            href={buildLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-green-300/40 transition hover:shadow-lg active:scale-95"
          >
            <Send className="h-4 w-4" />
            Send via WhatsApp
          </a>
        </div>
      </motion.div>
    </section>
  );
}
