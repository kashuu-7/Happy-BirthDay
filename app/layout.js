import "./globals.css";
import Navbar from "@/components/Navbar";
import Celebration from "@/components/Celebration";
import MusicButton from "@/components/MusicButton";
import { config } from "@/data/config";

export const metadata = {
  title: `Happy Birthday ${config.name} 🎉`,
  description: `A special birthday website for ${config.name}, made with love by ${config.from}.`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Pacifico&family=Poppins:wght@300;400;600;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="sky" aria-hidden="true" />
        <Navbar />
        <main className="main">{children}</main>
        <MusicButton />
        <Celebration />
      </body>
    </html>
  );
}
