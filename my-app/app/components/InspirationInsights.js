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
    <section className="w-full bg-white py-16 md:py-20 px-4 md:px-8 lg:px-16 overflow-hidden relative">
      <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row items-center lg:items-stretch gap-10 lg:gap-14 relative z-10">
        <div className="shrink-0 pt-0 lg:pt-0">
          <div 
            className="bg-[#F0F2F5] rounded-[20px] flex flex-col justify-center items-center w-[180px] h-[170px] lg:w-[224px] lg:h-[218px]"
          >
            <p 
              className="text-[#000000] font-semibold uppercase text-center"
              style={{ 
                fontFamily: "'Poppins', sans-serif", 
                fontSize: "clamp(18px, 2vw, 24px)",
                lineHeight: "1.2",
                letterSpacing: "0.1em"
              }}
            >
              Inspiration<br />
              & Insights
            </p>
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-between py-1 w-full lg:min-h-[480px]">
          {articles.map((article, index) => (
            <div key={article.id} className="w-full mb-8 lg:mb-0">
              <Link href={article.href} className="block group">
                <div className={`transition-all ${index !== 0 ? "pt-4 lg:pt-6" : ""}`}>
                  <h4
                    className={`transition-colors mb-2`}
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
                    className="text-left sm:text-justify lg:max-w-[500px]"
                    style={{ 
                      fontFamily: "'Poppins', sans-serif", 
                      fontSize: "13px", 
                      fontWeight: 400, 
                      lineHeight: "1.6",
                      color: article.featured ? "#0033A0" : "#666666"
                    }}
                  >
                    {article.description}
                  </p>
                </div>
              </Link>
              
              {index < articles.length - 1 && (
                <div className={`mt-6 h-[1.5px] w-full ${article.featured ? "bg-[#0033A0]" : "bg-[#D9D9D9]"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="w-full lg:w-[500px] flex flex-col sm:flex-row gap-3 shrink-0 h-auto sm:h-[400px] lg:h-[480px]">
          <div className="relative flex-[2] rounded-[25px] overflow-hidden group shadow-md h-[250px] sm:h-auto">
            <Image
              src="/images/pre-market.jpg"
              alt="Pre-Market"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <p className="text-white font-bold text-[15px] mb-2 leading-tight">Pre-Market</p>
              <p className="text-white/70 text-[11px] leading-relaxed">
                Evaluating Supply Chain Readiness<br />
                Before Committing Capital in<br />
                Emerging Markets
              </p>
            </div>
          </div>

          <div className="relative flex-1 rounded-[25px] overflow-hidden group shadow-md bg-black h-[150px] sm:h-auto">
            <Image
              src="/images/oprations.jpg"
              alt="Operations"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110 opacity-60"
            />
            <div className="absolute inset-0 flex items-end justify-center pb-6 sm:pb-10">
              <p className="text-white font-bold uppercase tracking-[0.2em] text-[10px] md:text-[11px] [writing-mode:horizontal-tb] sm:[writing-mode:vertical-lr] sm:rotate-180">
                Operations
              </p>
            </div>
          </div>

          <div className="relative flex-1 rounded-[25px] overflow-hidden group shadow-md bg-black h-[150px] sm:h-auto">
            <Image
              src="/images/growth&expensions.jpg"
              alt="Growth"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110 opacity-60"
            />
            <div className="absolute inset-0 flex items-end justify-center pb-6 sm:pb-10">
              <p className="text-white font-bold uppercase tracking-[0.2em] text-[10px] md:text-[11px] [writing-mode:horizontal-tb] sm:[writing-mode:vertical-lr] sm:rotate-180">
                Growth & Expansion
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
