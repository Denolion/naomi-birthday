import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Gift, Flower, Cake, Sparkles, Gem } from 'lucide-react';

export interface GiftItem {
  id: string;
  title: string;
  description: string;
  icon: 'gift' | 'flower' | 'cake' | 'sparkles' | 'gem';
  emoji: string;
}

const GIFTS: GiftItem[] = [
  { id: 'surprise', title: 'Birthday Surprise', description: 'A delightful surprise to make her day unforgettable.', icon: 'gift', emoji: '🎁' },
  { id: 'flowers', title: 'Flowers', description: 'Beautiful blooms to brighten her celebration.', icon: 'flower', emoji: '💐' },
  { id: 'cake', title: 'Birthday Cake', description: 'Sweet treats for the birthday girl.', icon: 'cake', emoji: '🍰' },
  { id: 'special', title: 'Special Gift', description: 'Something heartfelt just for her.', icon: 'sparkles', emoji: '💝' },
  { id: 'premium', title: 'Something Special', description: 'A premium token of love and appreciation.', icon: 'gem', emoji: '💎' },
];

const ICONS = {
  gift: Gift,
  flower: Flower,
  cake: Cake,
  sparkles: Sparkles,
  gem: Gem,
};

interface GiftSectionProps {
  onSendGift: (gift: GiftItem) => void;
}

export default function GiftSection({ onSendGift }: GiftSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="gifts" ref={ref} className="relative px-4 py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-4xl"
      >
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl font-bold text-rose-600 sm:text-4xl">
            🎁 Send Naomi a Gift
          </h2>
          <p className="mt-2 text-rose-400">Choose a gift to celebrate her special day</p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GIFTS.map((g, i) => {
            const Icon = ICONS[g.icon];
            return (
              <motion.div
                key={g.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group flex flex-col items-center rounded-2xl border border-white/60 bg-white/70 p-6 text-center shadow-lg shadow-rose-200/30 backdrop-blur transition-shadow hover:shadow-xl hover:shadow-rose-300/40"
              >
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-100 to-pink-100 text-rose-500 shadow-inner"
                >
                  <Icon className="h-8 w-8" />
                </motion.div>
                <h3 className="font-serif text-lg font-bold text-rose-600">{g.title}</h3>
                <p className="mt-1.5 flex-1 text-sm text-rose-400/90">{g.description}</p>
                <button
                  onClick={() => onSendGift(g)}
                  className="mt-4 w-full rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-rose-300/40 transition hover:shadow-lg hover:shadow-rose-400/50 active:scale-95"
                >
                  Send a Gift
                </button>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
