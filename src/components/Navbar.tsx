import { useEffect, useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';

const LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#message', label: 'Message' },
  { href: '#counter', label: 'Countdown' },
  { href: '#gifts', label: 'Gifts' },
  { href: '#whatsapp', label: 'Message Naomi' },
  { href: '#developer', label: 'Developer' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white/70 shadow-md backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <button
          onClick={() => go('#hero')}
          className="flex items-center gap-1.5 font-serif text-lg font-bold text-rose-600"
        >
          <Heart className="h-5 w-5 fill-rose-400 text-rose-400" />
          Naomi
        </button>

        {/* Desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <button
                onClick={() => go(l.href)}
                className="rounded-full px-3 py-1.5 text-sm font-medium text-rose-500 transition hover:bg-rose-100/70"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-full bg-white/70 p-2 text-rose-500 shadow-sm backdrop-blur md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-rose-100 bg-white/90 backdrop-blur md:hidden">
          <ul className="flex flex-col px-4 py-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => go(l.href)}
                  className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-rose-500 transition hover:bg-rose-50"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
