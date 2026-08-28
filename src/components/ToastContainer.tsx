import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X, AlertCircle } from 'lucide-react';
import type { Toast } from '@/hooks/useToast';

interface ToastContainerProps {
  toasts: Toast[];
  onDismiss: (id: number) => void;
}

const ICONS = {
  success: CheckCircle2,
  info: Info,
  error: AlertCircle,
};

const COLORS = {
  success: 'text-green-500',
  info: 'text-rose-500',
  error: 'text-red-500',
};

export default function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div className="fixed top-4 left-1/2 z-[80] flex w-full max-w-sm -translate-x-1/2 flex-col gap-2 px-4">
      <AnimatePresence>
        {toasts.map((t) => {
          const Icon = ICONS[t.type];
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              className="flex items-center gap-2 rounded-2xl bg-white/90 px-4 py-3 shadow-lg backdrop-blur"
            >
              <Icon className={`h-5 w-5 shrink-0 ${COLORS[t.type]}`} />
              <span className="flex-1 text-sm text-rose-700">{t.message}</span>
              <button onClick={() => onDismiss(t.id)} aria-label="Dismiss" className="text-rose-300">
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
