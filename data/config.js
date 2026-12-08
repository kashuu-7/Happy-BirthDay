// ============================================================
//  🎉 SAB KUCH YAHAN SE EDIT KARO — naam, photos, messages
// ============================================================

export const config = {
  name: "Hassan",
  from: "Kashan",

  // Birthday ki date (YYYY-MM-DD) — home page pe countdown dikhayega.
  // null rakho to countdown hide rahega. Example: "2026-12-10"
  birthday: "2026-12-09",

  tagline:
    "Wishing the most amazing person a day full of laughter, cake and pure happiness! 🎂",

  // Apni photos /public/photos/ me daalo (jpg/png/webp) aur yahan path update karo
  photos: [
    { src: "/photos/1.jpg.jpeg", caption: "Maroon kurta, full hero entry 😎" },
    { src: "/photos/2.jpg.jpeg", caption: "Black shirt + shades = attitude 🕶️" },
    { src: "/photos/3.jpg.jpeg", caption: "Poses aise jaise photoshoot booked ho 📸" },
    { src: "/photos/4.jpg.jpeg", caption: "Lights, camera, Hassan ✨" },
    { src: "/photos/5.jpg.jpeg", caption: "Close-up mein bhi handsome, ab bas karo 😏" },
    { src: "/photos/6.jpg.jpeg", caption: "Phoolon ke beech sabse bara phool 🌸" },
    { src: "/photos/7.jpg.jpeg", caption: "Birthday boy, one of a kind 💛" },
    { src: "/photos/1.jpg.jpeg", caption: "Memories 💛" },
  ],

  // Surprise page pe jo badi photo dikhegi
  surprisePhoto: "/photos/1.svg",

  candles: 5,

  wishes: [
    { emoji: "🎂", title: "Cake Time", text: "May your cake be huge, your slice be bigger, and nobody steal your piece (except me)." },
    { emoji: "🚀", title: "Big Dreams", text: "This year, may every goal you chase come running back to you." },
    { emoji: "😂", title: "Endless Laughs", text: "More inside jokes, more late-night laughing fits, more chaos together." },
    { emoji: "💪", title: "Strength", text: "May you stay as strong, kind and fearless as you've always been." },
    { emoji: "💰", title: "Success", text: "May your bank balance grow faster than your excuses for being late." },
    { emoji: "❤️", title: "Love & Peace", text: "May your heart always be full and your mind always at peace." },
  ],

  letter: `Dear Hassan,

Happy Birthday yaar! 🎉

Tum sirf dost nahi, bhai ho. Har mushkil waqt me tum saath khade rahe, har khushi me sabse zyada shor tumne machaya.

Thank you for all the laughs, the late-night talks, the random plans that somehow always worked out, and for being exactly who you are.

May this year bring you everything you've been working for — success, health, happiness and lots of cake.

Always here for you,
Kashan 💛`,

  reasons: [
    { emoji: "😂", text: "Your jokes are terrible, and that's exactly why they're hilarious." },
    { emoji: "🤝", text: "You show up — every single time it matters." },
    { emoji: "🧠", text: "You give the best advice (sometimes)." },
    { emoji: "🔥", text: "Your energy can light up any room." },
    { emoji: "🍕", text: "You never say no to food. A true legend." },
    { emoji: "💛", text: "You have a heart bigger than your ego. Barely." },
  ],

  finalMessage:
    "Another year older, another year more awesome. Here's to you, your dreams, and all the crazy memories we're still going to make. Love you bro! 🥳",
};


// GitHub Pages pe photos ke path theek karne ke liye — isay mat chhedna
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
config.photos = config.photos.map((p) => ({ ...p, src: base + p.src }));
config.surprisePhoto = base + config.surprisePhoto;