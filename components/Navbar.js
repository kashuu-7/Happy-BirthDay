"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { config } from "@/data/config";

const LINKS = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/gallery", label: "Memories", icon: "📸" },
  { href: "/wishes", label: "Wishes", icon: "💌" },
  { href: "/cake", label: "Cake", icon: "🎂" },
  { href: "/surprise", label: "Surprise", icon: "🎁" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="nav">
      <Link href="/" className="nav-logo">
        <span className="nav-logo-icon">🎉</span> {config.name}&apos;s Day
      </Link>
      <div className="nav-links">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href} className={`nav-link ${pathname === l.href ? "active" : ""}`}>
            <span className="nav-link-icon">{l.icon}</span>
            <span>{l.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
