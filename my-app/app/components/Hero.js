"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    
    <section
      className="relative w-full overflow-hidden bg-[#0c2380]"
      style={{ height: "600px" }}
    >
      
      <div 
        className="absolute top-0 right-0 h-full w-[65%] lg:w-[68%] xl:w-[65%]"
        style={{
          borderTopLeftRadius: "280px",
          borderBottomLeftRadius: "280px",
          borderBottomRightRadius: "280px",
          overflow: "hidden"
        }}
      >
        <Image
          src="/images/hero-office.jpg"
          alt="HLS Global Office"
          fill
          className="object-cover"
          priority
        />
        
        <div className="absolute inset-0 bg-black/10" />
      </div>

      <div
        className="absolute z-10"
        style={{
          top: "43%",
          left: "4%",
          transform: "translateY(-50%)",
          maxWidth: "400px",
        }}
      >
        
        <p className="text-[10px] font-semibold tracking-[0.1em] uppercase mb-4 whitespace-nowrap"
           style={{ color: "rgba(255,255,255,0.7)" }}>
          Accountants and Global Business Advisors
        </p>

        <h1 className="text-white font-extrabold leading-[1.05] mb-6"
            style={{ fontSize: "52px" }}>
          EMPOWERED
          <br />
          WORKPLACES
        </h1>

        <p className="text-white text-[12px] leading-relaxed mb-8 max-w-[340px]"
           style={{ color: "rgba(255,255,255,0.85)" }}>
          by fostering inclusivity, encouraging growth,
          promoting collaboration, valuing diversity,
          supporting innovation, and building trust for shared
          success.
        </p>

        <Link
          href="#"
          className="inline-flex items-center gap-2 text-white font-bold uppercase tracking-widest w-fit hover:opacity-90 transition-opacity"
          style={{ fontSize: "11px", backgroundColor: "#f47920", padding: "12px 22px", borderRadius: "4px" }}
        >
          
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0"
               fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
          Lets Connect
        </Link>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 z-40 flex items-center justify-between"
        style={{ backgroundColor: "#081a6e", height: "60px", padding: "0 56px", borderTop: "1px solid rgba(255,255,255,0.1)" }}
      >
        
        <p style={{ fontSize: "9px", color: "rgba(255,255,255,0.6)", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 500 }}>
          Accounting, Taxation, &amp; Business Advisory Between India, Japan, and the World
        </p>

        <div className="flex items-center gap-3 shrink-0">

          <div className="flex items-center">
            
            <div className="rounded-full overflow-hidden relative border-2 border-[#0c2380]"
                 style={{ width: "34px", height: "34px", zIndex: 4 }}>
              <Image src="/images/profile_pic_1 (1).png" alt="team member" fill className="object-cover" />
            </div>
            
            <div className="rounded-full overflow-hidden relative border-2 border-[#0c2380]"
                 style={{ width: "34px", height: "34px", marginLeft: "-10px", zIndex: 3 }}>
              <Image src="/images/profile_pic_1 (2).png" alt="team member" fill className="object-cover" />
            </div>
            
            <div className="rounded-full overflow-hidden relative border-2 border-[#0c2380]"
                 style={{ width: "34px", height: "34px", marginLeft: "-10px", zIndex: 2 }}>
              <Image src="/images/profile_pic_1 (3).png" alt="team member" fill className="object-cover" />
            </div>
            
            <div className="rounded-full border-2 border-[#0c2380] flex items-center justify-center cursor-pointer hover:bg-orange-600 transition-colors"
                 style={{ width: "34px", height: "34px", marginLeft: "-10px", zIndex: 1, backgroundColor: "#f47920" }}>
              <span style={{ color: "white", fontSize: "6px", fontWeight: 900, textAlign: "center", lineHeight: 1.1 }}>MORE</span>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex items-baseline" style={{ lineHeight: 1 }}>
              <span style={{ fontSize: "24px", fontWeight: 900, color: "white" }}>250</span>
              <span style={{ fontSize: "24px", fontWeight: 900, color: "#f47920" }}>&nbsp;+</span>
            </div>
            <p style={{ fontSize: "7px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.05em", lineHeight: 1.3, marginTop: "2px" }}>
              Enjoy Working<br />With Us
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
