"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "WHO WE SERVE", href: "#" },
  { label: "SOLUTIONS", href: "#" },
  { label: "RESOURCES", href: "#" },
  { label: "ABOUT US", href: "#" },
  { label: "CONTACT US", href: "#" },
];

export default function Navbar() {
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-[1440px] mx-auto px-6 flex items-center justify-between h-16">

        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/images/logo.png"
            alt="HLS Global Logo"
            width={50}
            height={50}
            priority
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[13px] font-semibold text-gray-800 tracking-wide hover:text-blue-800 transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">

          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="text-gray-700 hover:text-blue-800 transition-colors"
            aria-label="Toggle search"
          >
            
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
              />
            </svg>
          </button>

          <div className="relative">
            <select className="appearance-none text-[13px] font-semibold text-gray-800 bg-transparent cursor-pointer pr-5 focus:outline-none">
              <option value="IND">IND</option>
              <option value="USA">USA</option>
              <option value="JPN">JPN</option>
            </select>
            
            <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-gray-600 text-xs">▼</span>
          </div>

          <div className="relative">
            <select className="appearance-none text-[13px] font-semibold text-gray-800 bg-transparent cursor-pointer pr-5 focus:outline-none">
              <option value="EN">ENGLISH</option>
              <option value="JA">JAPANESE</option>
              <option value="HI">HINDI</option>
            </select>
            
            <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-gray-600 text-xs">▼</span>
          </div>
        </div>

        <button
          className="lg:hidden text-gray-700 focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? (
            
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {searchOpen && (
        <div className="hidden lg:block border-t border-gray-200 px-6 py-3 bg-white">
          <input
            type="text"
            placeholder="Search..."
            autoFocus
            className="w-full text-sm text-gray-700 outline-none placeholder-gray-400"
          />
        </div>
      )}

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[13px] font-semibold text-gray-800 tracking-wide hover:text-blue-800"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <div className="flex gap-4 mt-2">
            <select className="text-[13px] font-semibold text-gray-800 bg-transparent focus:outline-none">
              <option value="IND">IND</option>
              <option value="USA">USA</option>
              <option value="JPN">JPN</option>
            </select>
            <select className="text-[13px] font-semibold text-gray-800 bg-transparent focus:outline-none">
              <option value="EN">ENGLISH</option>
              <option value="JA">JAPANESE</option>
              <option value="HI">HINDI</option>
            </select>
          </div>
        </div>
      )}
    </header>
  );
}
