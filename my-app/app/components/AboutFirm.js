import Image from "next/image";

export default function AboutFirm() {
  return (
    <section className="bg-white py-12 md:py-20 px-4 md:px-8 lg:px-16 overflow-hidden relative min-h-fit">
      <div
        className="absolute top-0 left-0 opacity-[0.2] md:opacity-[0.35] pointer-events-none z-0 overflow-hidden w-full h-full md:w-[1009.5px] md:h-[1009.5px]"
        style={{ transform: "translate(-10%, -10%)" }}
      >
        <Image
          src="/images/world-map.jpg"
          alt="World Map Background"
          fill
          className="object-contain md:object-cover"
          priority
        />
      </div>

      <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row gap-8 lg:gap-14 relative z-10 items-center md:items-start">
        <div className="shrink-0 pt-0 md:pt-[72px]">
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

        <div className="flex-1 flex flex-col w-full">
          <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-8 mt-8 md:mt-0">
            <h2
              className="text-gray-800 tracking-tight"
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "clamp(20px, 3vw, 24px)",
                fontWeight: 400
              }}
            >
              HLS Global Group
            </h2>

            <div className="relative pt-4 shrink-0 w-full sm:w-auto">
              <div className="flex flex-wrap sm:flex-nowrap items-center bg-[#FF7F00] rounded-2xl sm:rounded-full px-2 py-1 justify-center">
                <span
                  className="text-black uppercase px-2 sm:px-4 text-center sm:text-left"
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: "clamp(10px, 1.5vw, 12px)",
                    fontWeight: 600,
                    lineHeight: "1.5"
                  }}
                >
                  We Are Located
                </span>
                <span
                  className="text-black px-2 sm:px-4 flex items-center gap-2 cursor-pointer border-l border-[#D96D00] sm:border-none ml-2 sm:ml-0"
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: "clamp(12px, 1.8vw, 15px)",
                    fontWeight: 600,
                    lineHeight: "1.5"
                  }}
                >
                  India
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="black" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
                    <path d="M0 0 L10 0 L5 6 Z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-stretch lg:items-start xl:items-stretch">
            <div
              className="flex-1 flex flex-col justify-between py-1 lg:min-h-[480px]"
            >
              <p
                className="text-gray-700 text-left sm:text-justify mb-8"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: "1.6",
                  maxWidth: "680px"
                }}
              >
                is an international accounting and business advisory firm with a focus on providing superior services in the areas of accounting, tax, audit, advisory, and consulting. Founded in 1990, we pride ourselves in delivering the highest levels of quality and customer service while remaining cost-effective. We have grown to more than 250 professionals serving clients in the United States, Japan, Mexico, India, Germany, and UAE. While catering to the business requirements of Japanese subsidiaries operating in the United States, Mexico, India, Germany, and UAE, we also provide comprehensive solutions to non-Japanese multinational companies operating in Japan.
              </p>

              <div className="flex flex-col max-w-lg mb-8 lg:mb-0">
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

            <div className="w-full lg:w-[500px] shrink-0">
              <div
                className="rounded-[25px] overflow-hidden relative h-[300px] sm:h-[400px] lg:h-[480px]"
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
      </div>
    </section>
  );
}