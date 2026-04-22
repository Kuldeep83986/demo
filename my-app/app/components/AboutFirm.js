import Image from "next/image";

export default function AboutFirm() {
  return (
    <section className="relative w-full bg-white flex justify-center overflow-hidden py-10 md:py-10 min-h-fit">


      <div className="w-full max-w-[1920px] px-6 md:px-12 lg:px-20 relative z-10 mx-auto">
        {/* Main Row */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-24 items-center lg:items-start relative">

          {/* Card + Text Row (Contains World Map) */}
          <div className="relative flex-1 flex flex-col md:flex-row gap-8 lg:gap-14 items-center md:items-start">
            {/* World Map Background restricted to this wrapper */}
            <div className="absolute inset-0 z-0 pointer-events-none ">
              <div className="absolute -inset-10 lg:-inset-40">
                <Image
                  src="/images/world-map.jpg"
                  alt="World Map Background"
                  fill
                  className="object-contain object-center"
                  priority
                />
              </div>
            </div>

            <div className="shrink-0 pt-0 md:pt-2 z-10">
              <div
                className="bg-[#F0F2F5] rounded-[20px] flex flex-col justify-center items-center w-[180px] h-[170px] lg:w-[224px] lg:h-[218px]"
              >
                <p
                  className="text-black font-semibold uppercase text-center"
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: "clamp(18px, 2vw, 24px)",
                    lineHeight: "1.1",
                    letterSpacing: "0"
                  }}
                >
                  ABOUT<br />FIRM
                </p>
              </div>
            </div>

            <div className="flex-1 flex flex-col w-full z-10 lg:max-w-[450px]">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-2 mt-8 md:mt-0">
                <h2
                  className="tracking-tight"
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    // fontSize: "clamp(24px, 4vw, 32px)",
                    fontSize: "20px",
                    fontWeight: 400,
                    color: "#333333"
                  }}
                >
                  HLS Global Group
                </h2>
              </div>

              <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-stretch lg:items-start xl:items-stretch">
                <div
                  className="flex-1 flex flex-col justify-between py-1 lg:min-h-[480px]"
                >
                  <p
                    className="text-gray-700 text-justify mb-8"
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontSize: "14px",
                      fontWeight: 400,
                      lineHeight: "1.6",
                      maxWidth: "450px",
                      textAlign: "justify"
                    }}
                  >
                    is an international accounting and business advisory firm with a focus on providing superior services in the areas of accounting, tax, audit, advisory, and consulting. Founded in 1990, we pride ourselves in delivering the highest levels of quality and customer service while remaining cost-effective. We have grown to more than 250 professionals serving clients in the United States, Japan, Mexico, India, Germany, and UAE. While catering to the business requirements of Japanese subsidiaries operating in the United States, Mexico, India, Germany, and UAE, we also provide comprehensive solutions to non-Japanese multinational companies operating in Japan.
                  </p>

                  <div className="flex flex-col max-w-[450px] mb-8 lg:mb-0">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10 border-b-[2.5px] border-[#0033A0] pb-6 mb-8 w-full">
                      <div>
                        <p
                          className="text-black leading-none mb-3"
                          style={{ fontFamily: "'Poppins', sans-serif", fontSize: "clamp(28px, 4vw, 36px)", fontWeight: 600 }}
                        >
                          250+
                        </p>
                        <p
                          className="text-[#666666] leading-snug"
                          style={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px", fontWeight: 400 }}
                        >
                          Professional Staff Members Globally
                        </p>
                      </div>
                      <div>
                        <p
                          className="text-black leading-none mb-3"
                          style={{ fontFamily: "'Poppins', sans-serif", fontSize: "clamp(28px, 4vw, 36px)", fontWeight: 600 }}
                        >
                          1000+
                        </p>
                        <p
                          className="text-[#666666] leading-snug"
                          style={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px", fontWeight: 400 }}
                        >
                          Clients in the HLS Global Network
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10 w-full mb-2">
                      <div>
                        <p
                          className="text-black leading-none mb-3"
                          style={{ fontFamily: "'Poppins', sans-serif", fontSize: "clamp(28px, 4vw, 36px)", fontWeight: 600 }}
                        >
                          35+
                        </p>
                        <p
                          className="text-[#666666] leading-snug"
                          style={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px", fontWeight: 400 }}
                        >
                          Years of Experience Connecting Japan and the World
                        </p>
                      </div>
                      <div>
                        <p
                          className="text-black leading-none mb-3"
                          style={{ fontFamily: "'Poppins', sans-serif", fontSize: "clamp(28px, 4vw, 36px)", fontWeight: 600 }}
                        >
                          15+
                        </p>
                        <p
                          className="text-[#666666] leading-snug"
                          style={{ fontFamily: "'Poppins', sans-serif", fontSize: "14px", fontWeight: 400 }}
                        >
                          Countries Covered With Our Alliance Network
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Building Image Column (Outside map area) */}
          <div className="w-full lg:w-[500px] shrink-0 flex flex-col z-10">
            {/* We Are Located Badge - Moved to top right */}
            <div className="relative shrink-0 w-full mb-6 flex justify-end">
              <div className="flex items-center bg-[#FF7300] rounded-full px-3 py-1.5 shadow-sm w-fit">
                <span
                  className="text-black uppercase px-3 text-[11px] font-semibold tracking-wide border-r border-[#D96D00]/30"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  We Are Located
                </span>
                <span
                  className="text-black px-3 flex items-center gap-2 cursor-pointer font-bold text-[13px]"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  India
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="black" className="shrink-0 translate-y-[0.5px]">
                    <path d="M0 0 L10 0 L5 6 Z" />
                  </svg>
                </span>
              </div>
            </div>

            <div
              className="rounded-[16px] overflow-hidden relative h-[300px] sm:h-[400px] lg:h-[480px] shadow-sm"
            >
              <Image
                src="/images/buliding.png"
                alt="HLS Global Group building"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}