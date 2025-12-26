import { Send } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function Hero() {
  const navigate = useNavigate();

  return (
    <section className="container mx-auto px-6 py-16 text-center">
      {/* Logo */}
      <h1 className="mb-4 tracking-[0.3em] text-sky-400 text-[48px] font-bold no-underline">
        STARTO
      </h1>

      {/* Subheading */}
      <h2 className="mb-3 text-[32px]">
        For First Time Founders
      </h2>

      {/* Tagline */}
      <p className="mb-8 text-gray-600">
        Your Startup. Built by AI. Fueled by Community.
      </p>

      {/* CTA Button */}
      <button 
        onClick={() => navigate("/login")}
        className="mb-16 inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-3 text-white transition-colors hover:bg-blue-700 text-[20px]"
      >
        <Send className="h-4 w-4" />
        Get Started
      </button>

      {/* Journey Section */}
      <div className="space-y-2">
        <h3 className="text-[24px]">Your Journey.</h3>
        <p className="text-gray-600">
          Supercharged By AI Co-Founders.
        </p>
      </div>
    </section>
  );
}