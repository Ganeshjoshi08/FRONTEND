import { Hero } from "../components/Hero";
import { AIAgents } from "../components/AIAgents";
import { Feedback } from "../components/Feedback";
import { Footer } from "../components/Footer";

export function Landing() {
  return (
    <div className="min-h-screen bg-[rgb(253,254,254)]">
      <Hero />
      <AIAgents />
      <Feedback />
      <Footer />
    </div>
  );
}
