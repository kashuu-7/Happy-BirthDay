# 🎉 Happy Birthday Hassan — Next.js Website

## Chalane ka tareeqa
```bash
npm install
npm run dev
```
Phir browser me kholo: http://localhost:3000

## Customize kaise karo
Sab kuch **`data/config.js`** me hai:
- `name`, `from` — naam
- `birthday` — "YYYY-MM-DD" doge to home pe countdown aayega
- `photos` — Hassan ki photos `public/photos/` me daalo (jaise `1.jpg`) aur yahan path badlo (`/photos/1.jpg`)
- `surprisePhoto` — surprise page ki badi gol photo
- `wishes`, `letter`, `reasons`, `finalMessage` — saare messages

## Pages
| Page | Kya hai |
|---|---|
| `/` Home | Welcome popup, wavy "Happy Birthday", udte balloons (click = pop), countdown, fireworks button |
| `/gallery` | Polaroid photos, lightbox popup (← → keys), confetti |
| `/wishes` | 3D flip cards + envelope jo khulta hai aur letter type hota hai |
| `/cake` | 3-tier cake, candles click karke bujhao → fireworks + popup |
| `/surprise` | Gift box 3 dafa tap → lid udta hai, photo reveal, reasons |

Neeche right corner me 🎵 button "Happy Birthday" tune bajata hai (koi audio file nahi chahiye).
Screen pe kahin bhi click karo to chhote patakhe chalte hain ✨

## Deploy
Vercel pe free: `npx vercel` ya GitHub pe push karke vercel.com se import.
