import { motion, useInView } from 'framer-motion';
import { Code2, MessageCircle } from 'lucide-react';
import { useRef } from 'react';
import { siteConfig } from '@/config/siteConfig';

export default function DeveloperSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const year = new Date().getFullYear();

  const phone = siteConfig.developer.whatsappNumber.replace(/[^0-9]/g, '');
  const link = `https://wa.me/${phone}?text=${encodeURIComponent(siteConfig.developer.defaultMessage)}`;

  return (
    <section id="developer" ref={ref} className="relative px-4 py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-2xl rounded-3xl border border-white/60 bg-gradient-to-br from-white/80 to-rose-50/80 p-6 text-center shadow-xl shadow-rose-200/40 backdrop-blur sm:p-10"
      >
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-500">
          <Code2 className="h-7 w-7" />
        </div>
        <span className="text-sm font-semibold uppercase tracking-wide text-rose-400">
          ✨ Want a Website Like This?
        </span>
        <h2 className="mt-2 font-serif text-2xl font-bold text-rose-600 sm:text-3xl">
          Designed &amp; Developed by {siteConfig.developer.name}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-rose-500/90">
          {siteConfig.developer.description}
        </p>

        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-rose-300/40 transition hover:shadow-lg active:scale-95"
        >
          <MessageCircle className="h-4 w-4" />
          💬 Contact the Developer
        </a>

        <p className="mt-8 text-xs text-rose-400/70">
          © {year} {siteConfig.developer.name}. All rights reserved.
        </p>
      </motion.div>
    </section>
  );
}
