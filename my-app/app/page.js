import Hero from "./components/Hero";
import HotTopics from "./components/HotTopics";
import AboutFirm from "./components/AboutFirm";
import InspirationInsights from "./components/InspirationInsights";

export default function Home() {
  return (
    <div>
      <Hero />
      <HotTopics />
      <AboutFirm />
      <InspirationInsights />
    </div>
  );
}
