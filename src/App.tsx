import { useState, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import BirthdayMessage from '@/components/BirthdayMessage';
import BirthdayCounter from '@/components/BirthdayCounter';
import GiftSection from '@/components/GiftSection';
import GiftModal from '@/components/GiftModal';
import WhatsAppMessage from '@/components/WhatsAppMessage';
import DeveloperSection from '@/components/DeveloperSection';
import Footer from '@/components/Footer';
import FloatingHearts from '@/components/FloatingHearts';
import ConfettiEffect from '@/components/ConfettiEffect';
import MusicPlayer from '@/components/MusicPlayer';
import BackToTop from '@/components/BackToTop';
import ToastContainer from '@/components/ToastContainer';
import { HeartBursts, useClickBurst } from '@/components/HeartBursts';
import { useMusic } from '@/hooks/useMusic';
import { useToast } from '@/hooks/useToast';
import type { GiftItem } from '@/components/GiftSection';

function App() {
  const music = useMusic();
  const { toasts, show, dismiss } = useToast();
  const { bursts, onClick: burstOnClick } = useClickBurst();
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [activeGift, setActiveGift] = useState<GiftItem | null>(null);
  const [photoExists] = useState(() => {
    // We can't synchronously check file existence; assume it may exist.
    // The Hero component handles the onError fallback gracefully.
    return true;
  });

  const handleOpenSurprise = useCallback(() => {
    music.startBirthdayMusic();
    setConfettiTrigger((c) => c + 1);
    show('Enjoy the celebration! 🎉', 'success');
    setTimeout(() => {
      document.querySelector('#message')?.scrollIntoView({ behavior: 'smooth' });
    }, 600);
  }, [music, show]);

  const handleSendGift = useCallback((gift: GiftItem) => {
    setActiveGift(gift);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden text-rose-700">
      <FloatingHearts />
      <HeartBursts bursts={bursts} />
      <ConfettiEffect trigger={confettiTrigger} />
      <ToastContainer toasts={toasts} onDismiss={dismiss} />

      <Navbar />

      <main className="relative z-10">
        <Hero onOpenSurprise={handleOpenSurprise} photoExists={photoExists} />
        <BirthdayMessage />
        <BirthdayCounter />
        <div onClick={burstOnClick}>
          <GiftSection onSendGift={handleSendGift} />
        </div>
        <WhatsAppMessage />
        <DeveloperSection />
        <Footer />
      </main>

      <GiftModal gift={activeGift} onClose={() => setActiveGift(null)} />

      {music.hasStarted && <MusicPlayer controller={music} />}
      <BackToTop />
    </div>
  );
}

export default App;
