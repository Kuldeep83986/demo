"use client";

import React from "react";
import Link from "next/link";

export default function HotTopics() {
  const topics = [
    {
      title: "Parliament Introduces Income Tax Bill to Reshape India's Direct Tax Landscape",
    },
    {
      title: "Indian Export Earnings at Risk as U.S. Tariffs Double to 50%",
    },
    {
      title: "India Eases Select BIS Norms While Tightening Overall Standards Enforcement",
    },
    {
      title: "India Modernizes Maritime Law with Carriage of Goods by Sea Bill, 2025",
    }
  ];

  return (
    <section className="relative w-full bg-white flex justify-center overflow-hidden py-10 md:py-16">
      
      <div className="w-full max-w-[1920px] px-6 md:px-12 lg:px-20 flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10 lg:gap-[60px]">
        
        <div className="relative shrink-0 uppercase flex items-center justify-center transition-transform hover:-translate-y-1 duration-300 cursor-pointer"
          style={{ 
            width: "206px", 
            height: "49px", 
            isolation: "isolate",
            fontFamily: "'Poppins', sans-serif", 
            fontWeight: 600, 
            fontSize: "12px",
            color: "#1B1B1B"
          }}>
          <div className="absolute top-0 bottom-0 left-0 bg-[#FF7300] -z-10 rounded-[6px]" style={{ right: "18px" }}></div>
          <div className="absolute top-0 bottom-0 bg-[#FF7300] -z-10" 
             style={{ right: "8px", width: "26px", transform: "skewX(20deg)", borderRadius: "6px" }}></div>
          <span className="relative z-10">HOT TOPICS</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex w-full lg:justify-between items-stretch gap-8 lg:gap-6 xl:gap-8">
          
          {topics.map((topic, index) => (
            <Link href="#" key={index} className="flex flex-col flex-1 justify-between group hover:opacity-80 transition-opacity min-w-0 md:min-h-[140px] lg:min-h-[126px]">
              
              <div>
                <div className="w-full h-[2.4px] bg-[#00338D] rounded-[1.2px] mb-5 md:mb-6" />
                
                <p className="text-[#333333]" 
                  style={{ 
                    fontFamily: "'Poppins', sans-serif", 
                    fontWeight: 400, 
                    fontSize: "clamp(12px, 0.9vw, 14px)",
                    lineHeight: "1.6",
                    letterSpacing: "-0.01em",
                    paddingRight: "10px",
                    wordBreak: "break-word"
                  }}>
                  {topic.title}
                </p>
              </div>

              <div className="flex justify-end mt-6 md:mt-8 shrink-0">
                <svg width="34" height="12" viewBox="0 0 34 12" fill="none" xmlns="http://www.w3.org/2000/svg" 
                  className="transition-transform group-hover:translate-x-2">
                  <path d="M1 6L33 6" stroke="#1B1B1B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M28 11L33 6L28 1" stroke="#1B1B1B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </Link>
          ))}

        </div>
      </div>
    </section>
  );
}
