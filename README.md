# 🎂 Happy Birthday Naomi Chepchirchir

A beautiful, premium, interactive birthday website dedicated to **Naomi Chepchirchir** (born 29 August 1997).

Elegant → Romantic → Premium → Interactive → Fast.

Built with **React + TypeScript + Vite + Tailwind CSS + Framer Motion**.

---

## ✨ Features

- Full-screen hero with animated circular photo placeholder
- Floating hearts, sparkles & rose petals animated background
- Typing birthday message with blinking cursor
- Dynamic age calculation (auto-updates every year)
- Live countdown to the next birthday
- "Today is Naomi's birthday!" banner on August 29
- Interactive gift cards with Paystack payment modal
- WhatsApp message sender (pre-filled, URL-encoded)
- Background music player (play/pause/mute/volume + equalizer)
- Confetti & heart-burst animations
- Developer branding section ("Denolion")
- Fully responsive, mobile-first design (tested 320px → 1440px+)
- Accessible: semantic HTML, ARIA labels, keyboard nav, `prefers-reduced-motion`
- SEO & social sharing metadata (Open Graph, Twitter/X, WhatsApp)

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

The site will be available at `http://localhost:5173`.

### 3. Build for production

```bash
npm run build
```

The optimized output goes to the `dist/` folder.

### 4. Preview the production build

```bash
npm run preview
```

---

## 🖼️ Adding Naomi's Photo

Place a photo at:

```
public/images/naomi.jpg
```

If the file is missing, the website automatically shows an elegant circular placeholder with a camera icon and "Naomi's Photo" text.

> **Tip:** Use a square photo (1:1 aspect ratio) for the best result. Recommended size: 600×600 px.

---

## 🎵 Adding the Birthday Song

Place your birthday song at:

```
public/music/birthday-song.mp3
```

The music starts when the visitor clicks **"💖 Open Your Birthday Surprise"** and loops continuously. A floating music-control button lets visitors play/pause, mute, and adjust volume.

---

## 💳 Configuring Paystack

### Frontend (Public Key)

1. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

2. Add your **public** key:

   ```
   VITE_PAYSTACK_PUBLIC_KEY=your_public_key_here
   ```

### Backend (Secret Key) — REQUIRED for production

> ⚠️ **NEVER expose your Paystack secret key in frontend code.**

Your secret key must only live server-side. Set it as an environment variable on your hosting platform:

```
PAYSTACK_SECRET_KEY=your_secret_key_here
```

#### Serverless function example (Vercel / Netlify)

Create a function (e.g. `api/initialize-payment.ts`) that:

1. Receives `{ email, amount, name, message }` from the frontend.
2. Calls Paystack's `https://api.paystack.co/transaction/initialize` with the secret key.
3. Returns the `authorization_url` and `reference`.

```ts
// Example (Vercel/Netlify serverless function)
export default async function handler(req: Request) {
  const { email, amount, name, message } = await req.json();
  const res = await fetch('https://api.paystack.co/transaction/initialize', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      amount: Math.round(amount * 100), // convert to kobo
      currency: 'KES',
      metadata: {
        custom_fields: [
          { display_name: 'Sender Name', variable_name: 'sender_name', value: name },
          { display_name: 'Gift Message', variable_name: 'gift_message', value: message },
        ],
      },
    }),
  });
  const data = await res.json();
  return Response.json(data);
}
```

Then update `src/services/paystack.ts` to call your backend instead of using the inline popup directly, and verify the transaction via `/transaction/verify` on success.

---

## 📱 Configuring WhatsApp Numbers

All customizable values are in one place:

```
src/config/siteConfig.ts
```

| Value | Field |
|-------|-------|
| Naomi's WhatsApp number | `whatsapp.number` |
| Default WhatsApp message | `whatsapp.defaultMessage` |
| Developer WhatsApp number | `developer.whatsappNumber` |
| Developer default message | `developer.defaultMessage` |
| Developer brand name | `developer.name` |
| Celebrant name | `celebrant.name` |
| Birthday date | `celebrant.birthday` |
| Birthday message | `celebrant.message` |
| Photo path | `celebrant.photo` |
| Music path | `music.src` |

---

## 🌐 Deployment

### Vercel

1. Push the project to GitHub.
2. Go to [vercel.com](https://vercel.com) → New Project → import the repo.
3. Vercel auto-detects Vite. No extra config needed.
4. Add environment variables (`VITE_PAYSTACK_PUBLIC_KEY`, and `PAYSTACK_SECRET_KEY` if using a serverless function).
5. Deploy.

### Netlify

1. Push to GitHub.
2. Go to [netlify.com](https://netlify.com) → Add new site → Import from Git.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add environment variables.
6. Deploy.

### GitHub Pages

1. Add `base: '/your-repo-name/'` to `vite.config.ts`.
2. Build: `npm run build`
3. Deploy the `dist/` folder using the `gh-pages` package or GitHub Actions:

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

## 📂 Project Structure

```
public/
  images/naomi.jpg          ← Add Naomi's photo here
  music/birthday-song.mp3   ← Add the birthday song here
  favicon.svg
src/
  components/
    Hero.tsx
    MusicPlayer.tsx
    BirthdayMessage.tsx
    BirthdayCounter.tsx
    GiftSection.tsx
    GiftModal.tsx
    WhatsAppMessage.tsx
    DeveloperSection.tsx
    FloatingHearts.tsx
    ConfettiEffect.tsx
    HeartBursts.tsx
    Navbar.tsx
    Footer.tsx
    BackToTop.tsx
    ToastContainer.tsx
  hooks/
    useBirthday.ts
    useMusic.ts
    useToast.ts
  services/
    paystack.ts
  config/
    siteConfig.ts
  App.tsx
  main.tsx
  index.css
.env.example
README.md
```

---

## 🔒 Security Notes

- **Never** commit `.env` or any file containing secret keys.
- The Paystack **public key** is safe in frontend code.
- The Paystack **secret key** must only exist server-side.
- Always verify transactions on your backend before confirming success.

---

## 🎨 Customization

Everything is centralized in `src/config/siteConfig.ts`. Change names, dates, messages, WhatsApp numbers, and Paystack config there — no need to hunt through components.

---

Designed & Developed by **Denolion** © 2026
