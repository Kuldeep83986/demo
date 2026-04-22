"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#00338D] min-h-[600px] md:h-[min(898px,calc(100vh-80px))] lg:max-h-[898px]"
    >
      <div
        className="absolute inset-0 md:left-auto md:right-0 md:h-full md:w-auto aspect-[1341/898] max-w-[1300px]"
        style={{
          clipPath: 'url(#heroCurve)',
          WebkitClipPath: 'url(#heroCurve)',
          zIndex: 0
        }}
      >
        <div className="hidden md:block absolute inset-0">
          <Image
            src="/images/hero-office.jpg"
            alt="HLS Global Office"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        <div className="md:hidden absolute inset-0">
          <Image
            src="/images/hero-office.jpg"
            alt="HLS Global Office mobile"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c2380]/80 via-transparent to-[#0c2380]/80" />
        </div>
      </div>

      <div
        className="absolute z-10 pointer-events-none inset-0 flex flex-col justify-center md:pt-[2%] lg:pt-[5%]"
      >
        <div className="w-full max-w-[1920px] mx-auto px-4 xl:pl-[71px] xl:pr-[89px]">
          <div className="md:max-w-[460px] pointer-events-auto">
            <p
              className="uppercase mb-1 md:mb-4 text-center md:text-left"
              style={{
                fontFamily: "var(--font-source-sans), 'Source Sans Pro', sans-serif",
                fontWeight: 700,
                fontSize: "12px",
                // letterSpacing: "0.15em",
                color: "#B8B3B3"
              }}
            >
              ACCOUNTANTS AND GLOBAL BUSINESS ADVISORS
            </p>

            <div className="w-fit mx-auto md:mx-0 mb-1 md:mb-6">
              <h1
                className="mb-2 text-center md:text-left tracking-tight"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 800,
                  fontSize: "clamp(38px, 7vw, 48px)",
                  lineHeight: "1.05",
                  color: "#FFFFFF"
                }}
              >
                EMPOWERED
                <br />
                WORKPLACES
              </h1>
              <div className="bg-white h-[3px] w-full opacity-80"></div>
            </div>

            <p
              className="mb-1 md:mb-10 text-center md:text-left mx-auto md:mx-0"
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 300,
                fontSize: "15px",
                lineHeight: "1.6",
                color: "#E2E2E2",
                maxWidth: "420px"
              }}
            >
              by fostering inclusivity, encouraging growth, promoting
              collaboration, valuing diversity, supporting innovation, and
              building trust for shared success.
            </p>

            <div className="flex justify-center md:justify-start">
              <Link
                href="#"
                className="group relative inline-flex items-center justify-center uppercase transition-transform duration-300"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  fontSize: "11px",
                  color: "#1B1B1B",
                  width: "165px",
                  height: "44px",
                  isolation: "isolate"
                }}
              >
                <div className="absolute top-0 bottom-0 left-0 bg-[#FF7300] -z-10 rounded-[4px]" style={{ right: "14px" }}></div>
                <div
                  className="absolute top-0 bottom-0 bg-[#FF7300] -z-10"
                  style={{
                    right: "6px",
                    width: "22px",
                    transform: "skewX(20deg)",
                    borderRadius: "4px"
                  }}
                ></div>

                <div className="flex items-center justify-center relative w-full h-full gap-2 px-2">
                  <svg className="shrink-0 text-[#1B1B1B] -ml-2" style={{ width: "18px", height: "10px" }} viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="2" y1="6" x2="22" y2="6"></line>
                    <polyline points="15 1 22 6 15 11"></polyline>
                  </svg>
                  <span className="pt-0.5 tracking-wide">LETS CONNECT</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 md:bottom-10 z-40 pointer-events-none">
        <div className="max-w-[1920px] mx-auto px-4 xl:pl-[71px] xl:pr-[89px] flex flex-col md:flex-row items-center md:items-end justify-between gap-6 md:gap-0 pointer-events-auto">
          <p
            className="uppercase text-center md:text-left max-w-xs md:max-w-none"
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 600,
              fontSize: "clamp(10px, 0.73vw, 13px)",
              lineHeight: "1.4",
              color: "#FFFFFF",
              letterSpacing: "0.02em"
            }}
          >
            Accounting, Taxation, & Business Advisory Between<br className="md:hidden" /> India, Japan, and the World
          </p>

          <div className="flex items-center gap-4 md:gap-[17px] isolation-isolate">
            <div className="flex items-center">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="rounded-full overflow-hidden relative border-2 border-[#4B4B4B]"
                  style={{
                    width: "clamp(42px, 4vw, 56px)",
                    height: "clamp(42px, 4vw, 56px)",
                    marginLeft: i > 1 ? "-25px" : "0",
                    zIndex: i
                  }}
                >
                  <Image src={`/images/profile_pic_1 (${i}).png`} alt="team member" fill className="object-cover" />
                </div>
              ))}
              <div className="rounded-full flex items-center justify-center cursor-pointer transition-colors border-2 border-white"
                style={{
                  width: "clamp(42px, 4vw, 56px)",
                  height: "clamp(42px, 4vw, 56px)",
                  marginLeft: "-25px",
                  zIndex: 4,
                  backgroundColor: "#FF7300"
                }}>
                <span className="text-white text-[10px] md:text-[11px] font-semibold font-['Poppins']">MORE</span>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <div className="text-white font-bold leading-tight font-['Poppins']" style={{ fontSize: "clamp(20px, 2vw, 24px)" }}>
                250 +
              </div>
              <p className="text-white font-medium opacity-90 font-['Poppins'] leading-tight" style={{ fontSize: "clamp(10px, 1vw, 11px)" }}>
                Enjoy Working<br />with us
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden SVG for Clip Path Definition */}
      <svg style={{ position: "absolute", width: 0, height: 0 }} aria-hidden="true">
        <defs>
          <clipPath id="heroCurve" clipPathUnits="objectBoundingBox">
            <path d="M 1 0.4102 L 0.5647 0.9562 C 0.5119 1.0222 0.4335 1.0120 0.3892 0.9334 L 0.0294 0.2936 C -0.0149 0.2149 -0.0080 0.0976 0.0447 0.0315 L 0.0698 0 H 1 V 0.4102 Z" />
          </clipPath>
        </defs>
      </svg>
    </section>
  );
}
