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
    <header className="sticky top-0 z-50 bg-white border-b border-black/5">
      <div className="max-w-[1920px] mx-auto px-4 xl:pl-[71px] xl:pr-[89px] flex items-center justify-between h-[64px] xl:h-[66px]">


        <Link href="/" className="flex items-center shrink-0">
          <div className="relative w-10 h-10 xl:w-[56px] xl:h-[56px]">
            <Image
              src="/images/logo.png"
              alt="HLS Global Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>


        {/* Desktop Navigation & Controls grouped to the right to match Figma exact spacing */}
        <div className="hidden lg:flex items-center lg:gap-[60px] xl:gap-[100px]">

          <nav className="flex items-center gap-6 xl:gap-[34px]">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[11px] xl:text-[12px] font-semibold text-[#0E2134] hover:text-[#0033A0] transition-colors duration-200 leading-none tracking-wide"
                style={{ fontFamily: "var(--font-source-sans), 'Source Sans Pro', sans-serif" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-6 xl:gap-[32px]">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-gray-700 hover:text-[#0033A0] transition-colors focus:outline-none flex items-center justify-center p-0"
              aria-label="Toggle search"
            >
              <svg width="22" height="22" viewBox="1602 27 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M1605.11 37.95C1605.11 35.8946 1605.92 33.9233 1607.38 32.4699C1608.83 31.0165 1610.8 30.2 1612.86 30.2C1614.91 30.2 1616.88 31.0165 1618.34 32.4699C1619.79 33.9233 1620.61 35.8946 1620.61 37.95C1620.61 40.0054 1619.79 41.9767 1618.34 43.4301C1616.88 44.8835 1614.91 45.7 1612.86 45.7C1610.8 45.7 1608.83 44.8835 1607.38 43.4301C1605.92 41.9767 1605.11 40.0054 1605.11 37.95ZM1612.86 27.1C1611.14 27.1 1609.44 27.5085 1607.91 28.2919C1606.38 29.0754 1605.06 30.2112 1604.05 31.6059C1603.05 33.0006 1602.39 34.6142 1602.13 36.3137C1601.87 38.0133 1602.02 39.7501 1602.56 41.3811C1603.11 43.0121 1604.03 44.4905 1605.26 45.6946C1606.48 46.8986 1607.98 47.7939 1609.62 48.3065C1611.26 48.8191 1613 48.9344 1614.7 48.6429C1616.39 48.3514 1617.99 47.6615 1619.37 46.63C1619.41 46.6886 1619.46 46.7441 1619.51 46.7959L1624.16 51.4459C1624.45 51.7282 1624.84 51.8844 1625.25 51.8809C1625.66 51.8774 1626.05 51.7144 1626.33 51.427C1626.62 51.1396 1626.78 50.7508 1626.79 50.3444C1626.79 49.938 1626.63 49.5465 1626.35 49.2542L1621.7 44.6042C1621.65 44.5522 1621.59 44.5041 1621.54 44.46C1622.75 42.848 1623.48 40.9312 1623.66 38.9244C1623.84 36.9176 1623.46 34.9 1622.56 33.0977C1621.66 31.2955 1620.27 29.7798 1618.56 28.7204C1616.85 27.6611 1614.87 27.1 1612.86 27.1Z" fill="#0E2134" />
              </svg>
            </button>

            <div className="flex items-center gap-4 xl:gap-[24px]">
              <div className="relative flex items-center">
                <select className="appearance-none text-[11px] xl:text-[12px] font-semibold text-[#0E2134] tracking-wide bg-transparent cursor-pointer pr-[16px] focus:outline-none leading-none z-10" style={{ fontFamily: "var(--font-source-sans), 'Source Sans Pro', sans-serif" }}>
                  <option value="IND">IND</option>
                  <option value="USA">USA</option>
                  <option value="JPN">JPN</option>
                </select>
                <span className="absolute right-0 flex items-center justify-center z-0 pointer-events-none">
                  <svg width="10" height="7" viewBox="1705 35.79 14 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1711.16 44.1282C1711.22 44.2043 1711.3 44.2666 1711.4 44.3096C1711.5 44.3527 1711.6 44.3751 1711.71 44.3751C1711.82 44.3751 1711.92 44.3527 1712.02 44.3096C1712.11 44.2666 1712.2 44.2043 1712.26 44.1282L1718.25 36.6968C1718.32 36.6111 1718.36 36.5107 1718.37 36.4065C1718.38 36.3024 1718.35 36.1984 1718.29 36.106C1718.24 36.0135 1718.15 35.9361 1718.05 35.8821C1717.94 35.8282 1717.82 35.7997 1717.7 35.7999H1705.72C1705.59 35.8003 1705.48 35.8291 1705.37 35.8832C1705.27 35.9373 1705.18 36.0146 1705.13 36.1069C1705.07 36.1991 1705.04 36.3028 1705.05 36.4067C1705.06 36.5107 1705.1 36.611 1705.17 36.6968L1711.16 44.1282Z" fill="#0E2134" />
                  </svg>
                </span>
              </div>

              <div className="relative flex items-center">
                <select className="appearance-none text-[11px] xl:text-[12px] font-semibold text-[#0E2134] tracking-wide bg-transparent cursor-pointer pr-[16px] focus:outline-none leading-none z-10" style={{ fontFamily: "var(--font-source-sans), 'Source Sans Pro', sans-serif" }}>
                  <option value="EN">ENGLISH</option>
                  <option value="JA">JAPANESE</option>
                  <option value="HI">HINDI</option>
                </select>
                <span className="absolute right-0 flex items-center justify-center z-0 pointer-events-none">
                  <svg width="10" height="7" viewBox="1705 35.79 14 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1711.16 44.1282C1711.22 44.2043 1711.3 44.2666 1711.4 44.3096C1711.5 44.3527 1711.6 44.3751 1711.71 44.3751C1711.82 44.3751 1711.92 44.3527 1712.02 44.3096C1712.11 44.2666 1712.2 44.2043 1712.26 44.1282L1718.25 36.6968C1718.32 36.6111 1718.36 36.5107 1718.37 36.4065C1718.38 36.3024 1718.35 36.1984 1718.29 36.106C1718.24 36.0135 1718.15 35.9361 1718.05 35.8821C1717.94 35.8282 1717.82 35.7997 1717.7 35.7999H1705.72C1705.59 35.8003 1705.48 35.8291 1705.37 35.8832C1705.27 35.9373 1705.18 36.0146 1705.13 36.1069C1705.07 36.1991 1705.04 36.3028 1705.05 36.4067C1705.06 36.5107 1705.1 36.611 1705.17 36.6968L1711.16 44.1282Z" fill="#0E2134" />
                  </svg>
                </span>
              </div>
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
          <div className="max-w-[1920px] mx-auto xl:pl-[71px] xl:pr-[89px]">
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
