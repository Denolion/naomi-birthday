import { Heart } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative px-4 py-8 text-center">
      <p className="flex items-center justify-center gap-1.5 text-sm text-rose-400">
        Made with <Heart className="h-4 w-4 fill-rose-400 text-rose-400" /> for {siteConfig.celebrant.shortName}
      </p>
      <p className="mt-1 text-xs text-rose-400/70">
        © {year} {siteConfig.developer.name}. All rights reserved.
      </p>
    </footer>
  );
}
