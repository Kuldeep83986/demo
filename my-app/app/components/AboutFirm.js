import Image from "next/image";

const stats = [
  {
    id: 1,
    number: "250+",
    label: "Professional Staff\nMembers Globally",
  },
  {
    id: 2,
    number: "1000+",
    label: "Clients in the HLS\nGlobal Network",
  },
  {
    id: 3,
    number: "35+",
    label: "Years of Experience\nConnecting Japan\nand the World",
  },
  {
    id: 4,
    number: "15+",
    label: "Countries Covered\nWith Our Alliance\nNetwork",
  },
];

export default function AboutFirm() {
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start gap-12">

          <div className="shrink-0">
            <div
              className="w-[140px] h-[140px] rounded-2xl flex items-center justify-center bg-[#f3f4f6]"
            >
              <h2 className="text-[14px] font-bold uppercase text-gray-800 text-center leading-tight tracking-[0.2em]">
                About
                <br />
                Firm
              </h2>
            </div>
          </div>

          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              HLS Global Group
            </h3>

            <p className="text-[14px] text-gray-600 leading-[1.8] mb-12 max-w-[550px]">
              is an international accounting and business advisory firm with a focus
              on providing superior services in the areas of accounting, tax, audit,
              advisory, and consulting. Founded in 1990, we pride ourselves in
              delivering the highest levels of quality and customer service while
              remaining cost-effective. We have grown to more than 250 professionals
              serving clients in the United States, Japan, Mexico, India, Germany,
              and UAE. While catering to the business requirements of Japanese
              subsidiaries operating in the United States, Mexico, India, Germany,
              and UAE, we also provide comprehensive solutions to non-Japanese
              multinational companies operating in Japan.
            </p>

            <div className="grid grid-cols-2 gap-y-10 max-w-[450px]">
              
              <div>
                <p className="text-4xl font-extrabold text-gray-900 mb-2">250+</p>
                <p className="text-[13px] text-gray-500 leading-snug">
                  Professional Staff<br />Members Globally
                </p>
              </div>
              <div>
                <p className="text-4xl font-extrabold text-gray-900 mb-2">1000+</p>
                <p className="text-[13px] text-gray-500 leading-snug">
                  Clients in the HLS<br />Global Network
                </p>
              </div>

              <div className="col-span-2 border-t border-gray-200" />

              <div>
                <p className="text-4xl font-extrabold text-gray-900 mb-2">35+</p>
                <p className="text-[13px] text-gray-500 leading-snug">
                  Years of Experience<br />Connecting Japan<br />and the World
                </p>
              </div>
              <div>
                <p className="text-4xl font-extrabold text-gray-900 mb-2">15+</p>
                <p className="text-[13px] text-gray-500 leading-snug">
                  Countries Covered<br />With Our Alliance<br />Network
                </p>
              </div>
            </div>
          </div>

          <div className="w-full md:w-[450px] flex flex-col items-end">
            
            <div className="mb-6 flex items-center rounded-full overflow-hidden shadow-sm">
              <span className="bg-[#f47920] text-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-widest">
                We Are Located
              </span>
              <span className="bg-[#1a1c1d] text-white px-4 py-2.5 text-[11px] font-bold flex items-center gap-2">
                INDIA
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-3 w-3 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </div>

            <div className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden shadow-lg border border-gray-50">
              <Image
                src="/images/buliding.png"
                alt="HLS Global Office Building"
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
