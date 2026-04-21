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
    <header className="sticky top-0 z-50 bg-white shadow-sm ring-1 ring-black/5">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">


        <Link href="/" className="flex items-center shrink-0">
          <div className="relative w-10 h-10 md:w-12 md:h-12 lg:w-[50px] lg:h-[50px]">
            <Image
              src="/images/logo.png"
              alt="HLS Global Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>


        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[12px] xl:text-[13px] font-semibold text-gray-800 tracking-wide hover:text-[#0033A0] transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>


        <div className="hidden lg:flex items-center gap-4 xl:gap-6">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="text-gray-700 hover:text-[#0033A0] transition-colors p-2"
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

          <div className="flex items-center gap-4">
            <div className="relative">
              <select className="appearance-none text-[12px] xl:text-[13px] font-semibold text-gray-800 bg-transparent cursor-pointer pr-5 focus:outline-none">
                <option value="IND">IND</option>
                <option value="USA">USA</option>
                <option value="JPN">JPN</option>
              </select>
              <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-gray-600 text-[10px]">▼</span>
            </div>

            <div className="relative">
              <select className="appearance-none text-[12px] xl:text-[13px] font-semibold text-gray-800 bg-transparent cursor-pointer pr-5 focus:outline-none">
                <option value="EN">ENGLISH</option>
                <option value="JA">JAPANESE</option>
                <option value="HI">HINDI</option>
              </select>
              <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-gray-600 text-[10px]">▼</span>
            </div>
          </div>
        </div>


        <div className="lg:hidden flex items-center gap-4">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-700 focus:outline-none p-2"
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
      </div>


      {searchOpen && (
        <div className="hidden lg:block border-t border-gray-100 px-8 py-4 bg-white animate-in slide-in-from-top duration-300">
          <div className="max-w-[1440px] mx-auto">
            <input
              type="text"
              placeholder="Search..."
              autoFocus
              className="w-full text-base text-gray-800 outline-none placeholder-gray-400"
            />
          </div>
        </div>
      )}


      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 flex flex-col items-center animate-in slide-in-from-top duration-300">
          <nav className="w-full px-6 py-8 flex flex-col items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[14px] font-semibold text-gray-800 tracking-wide hover:text-[#0033A0] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            
            <div className="w-full h-px bg-gray-100 my-2" />

            <div className="flex items-center gap-8 pt-2">
              <div className="relative">
                <select className="appearance-none text-[13px] font-semibold text-gray-800 bg-transparent pr-4 focus:outline-none">
                  <option value="IND">IND</option>
                  <option value="USA">USA</option>
                  <option value="JPN">JPN</option>
                </select>
                <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-gray-600 text-[10px]">▼</span>
              </div>
              <div className="relative">
                <select className="appearance-none text-[13px] font-semibold text-gray-800 bg-transparent pr-4 focus:outline-none">
                  <option value="EN">ENGLISH</option>
                  <option value="JA">JAPANESE</option>
                  <option value="HI">HINDI</option>
                </select>
                <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-gray-600 text-[10px]">▼</span>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
