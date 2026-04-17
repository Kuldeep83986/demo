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
    <section className="w-full bg-white py-16 border-t border-gray-50">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start gap-12">

          <div className="shrink-0">
            <div
              className="w-[140px] h-[140px] rounded-2xl flex items-center justify-center bg-[#f3f4f6]"
            >
              <h2 className="text-[14px] font-bold uppercase text-gray-800 text-center leading-tight tracking-[0.2em]">
                Inspiration
                <br />
                & Insights
              </h2>
            </div>
          </div>

          <div className="flex-1">
            <div className="space-y-0">
              {articles.map((article, index) => (
                <div key={article.id} className="group">
                  <Link href={article.href} className="block py-6 transition-all">
                    
                    <h4
                      className={`text-[15px] font-bold mb-3 transition-colors ${
                        article.featured ? "text-[#1a237e]" : "text-gray-900 group-hover:text-[#f47920]"
                      }`}
                    >
                      {article.title}
                    </h4>

                    <p
                      className={`text-[13px] leading-relaxed max-w-[500px] ${
                        article.featured ? "text-[#1a237e]/80" : "text-gray-500"
                      }`}
                    >
                      {article.description}
                    </p>

                    {article.featured && (
                      <div className="mt-6 h-[2px] w-full bg-[#1a237e]" />
                    )}
                  </Link>

                  {index > 0 && index < articles.length && !articles[index-1].featured && (
                    <div className="h-[1px] w-full bg-gray-100" />
                  )}
                  
                  {article.featured && index < articles.length - 1 && (
                     <div className="h-0" /> 
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="w-full md:w-[480px] flex gap-3 h-[380px]">
            
            <div className="relative flex-[2] rounded-2xl overflow-hidden group shadow-md">
              <Image
                src="/images/pre-market.jpg"
                alt="Pre-Market"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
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

            <div className="relative flex-1 rounded-2xl overflow-hidden group shadow-md">
              <Image
                src="/images/oprations.jpg"
                alt="Operations"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-white font-bold uppercase tracking-[0.2em] text-[11px] [writing-mode:vertical-lr] rotate-180">
                  Operations
                </p>
              </div>
            </div>

            <div className="relative flex-1 rounded-2xl overflow-hidden group shadow-md">
              <Image
                src="/images/growth&expensions.jpg"
                alt="Growth"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-white font-bold uppercase tracking-[0.2em] text-[11px] [writing-mode:vertical-lr] rotate-180">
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
