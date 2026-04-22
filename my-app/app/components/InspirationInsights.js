import Image from "next/image";
import Link from "next/link";

const articles = [
  {
    id: 1,
    title: "Pre-market Entry",
    description:
      "Pre-market entry means trading securities before regular market hours to react to overnight news, with lower liquidity and wider spreads.",
    featured: true,
    href: "#",
  },
  {
    id: 2,
    title: "Market Entry",
    description:
      "Research demand, assess competition, choose mode, localize offering, comply regulations, price strategically, partner locally, iterate learning.",
    featured: false,
    href: "#",
  },
  {
    id: 3,
    title: "Operations",
    description:
      "Planning, organizing, and managing processes to efficiently produce goods or services, ensuring quality, cost-effectiveness, and customer satisfaction.",
    featured: false,
    href: "#",
  },
  {
    id: 4,
    title: "Growth & Expansion",
    description:
      "Increasing business size, market reach, revenue, and resources to achieve long-term sustainability and competitive advantage.",
    featured: false,
    href: "#",
  },
];

export default function InspirationInsights() {
  return (
    <section className="relative w-full bg-white flex justify-center overflow-hidden py-16 md:py-20">
      {/* Outer container — mirrors AboutFirm exactly */}
      <div className="w-full max-w-[1920px] px-6 md:px-12 lg:px-20 relative z-10 mx-auto">
        {/* Main Row */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-24 items-center lg:items-start relative">

          {/* Left group: Card + Article List (inner gap-14 matches AboutFirm inner gap) */}
          <div className="flex-1 flex flex-col md:flex-row gap-8 lg:gap-14 items-start">

            {/* Label Card */}
            <div className="shrink-0">
              <div
                className="bg-[#F0F2F5] rounded-[20px] flex flex-col justify-center items-center w-[180px] h-[170px] lg:w-[224px] lg:h-[218px] shadow-sm"
              >
                <p
                  className="text-[#1B1B1B] font-bold uppercase text-center"
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: "18px",
                    lineHeight: "1.3",
                    letterSpacing: "0.02em"
                  }}
                >
                  INSPIRATION &<br />
                  INSIGHTS
                </p>
              </div>
            </div>

            {/* Article List — same max-width as AboutFirm content: lg:max-w-[450px] */}
            <div className="flex-1 flex flex-col w-full lg:max-w-[450px]">
              {articles.map((article, index) => (
                <div key={article.id} className="w-full">
                  <div className={index !== 0 ? "pt-7" : ""}>
                    <Link href={article.href} className="block group">
                      <h4
                        className="transition-colors mb-0.5"
                        style={{
                          fontFamily: "'Poppins', sans-serif",
                          fontSize: "15px",
                          fontWeight: 600,
                          color: article.featured ? "#0033A0" : "#1B1B1B"
                        }}
                      >
                        {article.title}
                      </h4>

                      <p
                        className="mb-2"
                        style={{
                          fontFamily: "'Poppins', sans-serif",
                          fontSize: "12px",
                          fontWeight: 400,
                          lineHeight: "1.2",
                          color: article.featured ? "#0033A0" : "#000000",
                          textAlign: "justify"
                        }}
                      >
                        {article.description}
                      </p>
                    </Link>
                  </div>

                  <div className={`w-full ${article.featured ? "bg-[#0033A0] h-[2px]" : "bg-[#D9D9D9] h-[1px]"}`} />
                </div>
              ))}
            </div>
          </div>

          {/* Right Side Cards — same width as About Firm building column: lg:w-[500px] */}
          <div className="w-full lg:w-[500px] flex flex-col sm:flex-row gap-3 shrink-0 h-auto lg:h-[400px]">
            {/* Featured Card */}
            <div className="relative flex-[2.7] rounded-[20px] overflow-hidden group shadow-md h-[300px] sm:h-auto">
              <Image
                src="/images/pre-market.jpg"
                alt="Pre-Market"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <p className="text-white font-semibold text-[20px] mb-2 leading-tight">Pre-Market</p>
                <p className="text-white/90 leading-relaxed max-w-[220px]" style={{ fontSize: "14px", fontWeight: 400 }}>
                  Evaluating Supply Chain Readiness Before Committing Capital in Emerging Markets
                </p>
              </div>
            </div>

            {/* Vertical Card 1 (Operations) */}
            <div className="relative flex-1 rounded-[20px] overflow-hidden group shadow-md bg-black h-[150px] sm:h-auto">
              <Image
                src="/images/oprations.jpg"
                alt="Operations"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110 opacity-70"
              />
              <div className="absolute inset-0 flex items-end justify-center pb-12">
                <p
                  className="text-white font-bold uppercase tracking-[0.15em] text-[12px] whitespace-nowrap"
                  style={{
                    writingMode: 'vertical-rl',
                    transform: 'rotate(180deg)'
                  }}
                >
                  Operations
                </p>
              </div>
            </div>

            {/* Vertical Card 2 (Growth & Expansion) */}
            <div className="relative flex-1 rounded-[20px] overflow-hidden group shadow-md bg-black h-[150px] sm:h-auto">
              <Image
                src="/images/growth&expensions.jpg"
                alt="Growth & Expansion"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110 opacity-70"
              />
              <div className="absolute inset-0 flex items-end justify-center pb-12">
                <p
                  className="text-white font-bold uppercase tracking-[0.15em] text-[12px] whitespace-nowrap"
                  style={{
                    writingMode: 'vertical-rl',
                    transform: 'rotate(180deg)'
                  }}
                >
                  Growth & Expansion
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
