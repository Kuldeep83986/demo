import Link from "next/link";

const topics = [
  {
    id: 1,
    text: "Parliament Introduces Income Tax Bill to Reshape India's Direct Tax Landscape",
    href: "#",
  },
  {
    id: 2,
    text: "Indian Export Earnings at Risk as U.S. Tariffs Double to 50%",
    href: "#",
  },
  {
    id: 3,
    text: "India Eases Select BIS Norms While Tightening Overall Standards Enforcement",
    href: "#",
  },
  {
    id: 4,
    text: "India Modernizes Maritime Law with Carriage of Goods by Sea Bill, 2025",
    href: "#",
  },
];

export default function HotTopics() {
  return (
    <section className="w-full bg-white py-6 border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto px-6 flex items-start gap-6">

        <div className="shrink-0 flex items-start pt-1">
          <div
            className="bg-[#f47920] px-5 py-2"
            style={{ transform: "skewX(-10deg)" }}
          >
            <span
              className="text-white font-bold text-[11px] tracking-widest uppercase block"
              style={{ transform: "skewX(10deg)" }}
            >
              Hot Topics
            </span>
          </div>
        </div>

        <div className="flex flex-1">
          {topics.map((topic, index) => (
            <Link
              key={topic.id}
              href={topic.href}
              className="flex-1 flex flex-col justify-between px-4 group hover:bg-gray-50 transition-colors"
              style={{
                borderLeft: index !== 0 ? "1px solid #e5e7eb" : "none",
                minHeight: "90px",
              }}
            >
              
              <div>
                
                <div
                  className="mb-3"
                  style={{ height: "2px", backgroundColor: "#1a237e", width: "100%" }}
                />
                
                <p className="text-[12px] text-gray-800 font-medium leading-snug">
                  {topic.text}
                </p>
              </div>

              <div className="mt-3">
                <span
                  className="text-gray-500 group-hover:text-[#f47920] transition-colors text-base"
                >
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
