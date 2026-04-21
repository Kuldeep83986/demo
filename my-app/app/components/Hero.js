"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#0c2380] min-h-[600px] md:min-h-[750px] lg:h-screen lg:max-h-[900px]"
    >
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="heroImageCurve" clipPathUnits="objectBoundingBox">
            <path d="M1.00000 0.41031L0.56458 0.95642C0.51190 1.02249 0.43333 1.01228 0.38909 0.93361L0.02918 0.29363C-0.01506 0.21496 -0.00822 0.09762 0.04446 0.03155L0.06961 0.00000H1.00000V0.41031Z" />
          </clipPath>
        </defs>
      </svg>

      <div
        className="absolute inset-0 md:left-auto md:right-0 md:h-full md:w-[70%]"
        style={{
          clipPath: "unset",
          zIndex: 0
        }}
      >
        <div className="hidden md:block absolute inset-0" style={{ clipPath: "url(#heroImageCurve)" }}>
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
        className="absolute z-10 flex flex-col justify-center md:justify-end px-6 md:px-0"
        style={{
          bottom: "clamp(80px, 15vh, 190px)", 
          left: "clamp(5%, 8%, 8%)",
          maxWidth: "90vw", 
        }}
      >
        <div className="md:max-w-[45vw]">
          <p 
            className="uppercase mb-4 md:mb-[2vh] text-center md:text-left" 
            style={{ 
              fontFamily: "'Source Sans Pro', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(12px, 2.5vw, 16px)",
              lineHeight: "100%",
              color: "#B8B3B3"
            }}
          >
            ACCOUNTANTS AND GLOBAL BUSINESS ADVISORS
          </p>

          <div className="w-fit mx-auto md:mx-0 mb-6 md:mb-[4vh]">
            <h1 
              className="mb-4 md:mb-[2vh] text-center md:text-left" 
              style={{ 
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                fontSize: "clamp(40px, 8vw, 64px)",
                lineHeight: "1.1",
                color: "#FFFFFF"
              }}
            >
              EMPOWERED
              <br />
              WORKPLACES
            </h1>
            <div className="bg-white h-1 md:h-1.5 w-full"></div>
          </div>

          <p 
            className="mb-8 md:mb-[5vh] text-center md:text-left mx-auto md:mx-0" 
            style={{ 
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 300,
              fontSize: "clamp(14px, 1.2vw, 18px)", 
              lineHeight: "1.5", 
              color: "#FFFFFF",
              maxWidth: "480px"
            }}
          >
            by fostering inclusivity, encouraging growth, promoting
            collaboration, valuing diversity, supporting innovation, and
            building trust for shared success.
          </p>

          <div className="flex justify-center md:justify-start">
            <Link
              href="#"
              className="group relative inline-flex items-center justify-center uppercase hover:-translate-y-1 hover:shadow-lg transition-transform duration-300"
              style={{ 
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 600,
                fontSize: "12px", 
                color: "#1B1B1B",
                width: "206px",
                height: "49px",
                isolation: "isolate"
              }}
            >
              <div className="absolute top-0 bottom-0 left-0 bg-[#FF7300] -z-10 rounded-[6px]" style={{ right: "18px" }}></div>
              <div 
                className="absolute top-0 bottom-0 bg-[#FF7300] -z-10" 
                style={{ 
                  right: "8px", 
                  width: "26px",
                  transform: "skewX(20deg)", 
                  borderRadius: "6px"
                }}
              ></div>
              
              <div className="flex items-center justify-center relative w-full h-full gap-2 px-2">
                <svg className="shrink-0 text-[#1B1B1B]" style={{ width: "22px", height: "12px" }} viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="2" y1="6" x2="22" y2="6"></line>
                  <polyline points="15 1 22 6 15 11"></polyline>
                </svg>
                <span className="pt-0.5">LETS CONNECT</span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 md:bottom-10 left-[5%] right-[5%] md:left-[8%] md:right-[8%] z-40 flex flex-col md:flex-row items-center md:items-end justify-between gap-6 md:gap-0">
        <p 
          className="uppercase text-center md:text-left max-w-xs md:max-w-none" 
          style={{ 
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 600,
            fontSize: "clamp(10px, 0.73vw, 14px)", 
            lineHeight: "1.4", 
            color: "#FFFFFF",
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
                  width: "clamp(40px, 4vw, 62px)", 
                  height: "clamp(40px, 4vw, 62px)", 
                  marginLeft: i > 1 ? "-25px" : "0", 
                  zIndex: i 
                }}
              >
                <Image src={`/images/profile_pic_1 (${i}).png`} alt="team member" fill className="object-cover" />
              </div>
            ))}
            <div className="rounded-full flex items-center justify-center cursor-pointer transition-colors border-2 border-white"
              style={{ 
                width: "clamp(40px, 4vw, 62px)", 
                height: "clamp(40px, 4vw, 62px)", 
                marginLeft: "-25px", 
                zIndex: 4, 
                backgroundColor: "#FF7300" 
              }}>
              <span className="text-white text-[10px] md:text-[12px] font-semibold font-['Poppins']">MORE</span>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="text-white font-bold leading-tight font-['Poppins']" style={{ fontSize: "clamp(20px, 2vw, 28px)" }}>
              250 +
            </div>
            <p className="text-white font-normal font-['Poppins'] leading-tight" style={{ fontSize: "clamp(10px, 1vw, 12px)" }}>
              Enjoy Working<br />with us
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
