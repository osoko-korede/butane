"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import butaneLogo from "@/public/butaneLogo.svg";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative bg-white px-6 py-4 text-black sm:px-10 sm:py-6 lg:px-20 lg:py-6">
      <div className="flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-4">
          <Image
            src={butaneLogo}
            alt="Butane Studio"
            className="h-6 w-auto sm:h-10"
            priority
          />
        </Link>

        <nav className="hidden gap-12 text-sm sm:flex sm:text-base tracking-tight">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 sm:hidden"
        >
          <span
            className={`h-0.5 w-6 bg-black transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-6 bg-black transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-6 bg-black transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 pt-6 font-mono text-sm sm:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
