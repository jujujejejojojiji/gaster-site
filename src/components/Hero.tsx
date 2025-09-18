import React from "react";
import { TrendingUp } from "lucide-react";

const Hero = () => {
  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Floating logos and gas effects */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        {/* Gas clouds */}
        <div className="gas-cloud absolute top-32 left-16 w-24 h-24" style={{ animationDelay: "0s" }}></div>
        <div className="gas-cloud absolute top-48 right-32 w-32 h-32" style={{ animationDelay: "2s" }}></div>
        <div className="gas-cloud absolute bottom-32 left-1/3 w-28 h-28" style={{ animationDelay: "4s" }}></div>
        <div className="gas-cloud absolute top-64 left-1/2 w-20 h-20" style={{ animationDelay: "1s" }}></div>
        <div className="gas-cloud absolute bottom-48 right-16 w-36 h-36" style={{ animationDelay: "3s" }}></div>

        {/* Fart bubbles */}
        <div className="fart-bubble absolute top-40 left-1/4 w-16 h-12" style={{ animationDelay: "0.5s" }}></div>
        <div className="fart-bubble absolute top-56 right-1/4 w-20 h-14" style={{ animationDelay: "2.5s" }}></div>
        <div className="fart-bubble absolute bottom-40 left-1/2 w-[4.5rem] h-[3.25rem]" style={{ animationDelay: "4.5s" }}></div>
        <div className="fart-bubble absolute top-72 right-1/3 w-14 h-10" style={{ animationDelay: "1.5s" }}></div>
        <div className="fart-bubble absolute bottom-56 left-20 w-[5.5rem] h-16" style={{ animationDelay: "3.5s" }}></div>

        {/* Floating logos */}
        <img
          src="/GASTER.jpg" // ✅ correct path
          alt="GASTER"
          className="absolute top-20 left-10 w-16 h-16 rounded-full opacity-30 animate-float"
        />
        <img
          src="/GASTER.jpg"
          alt="GASTER"
          className="absolute top-40 right-20 w-12 h-12 rounded-full opacity-25 animate-float"
          style={{ animationDelay: "2s" }}
        />
        <img
          src="/GASTER.jpg"
          alt="GASTER"
          className="absolute bottom-40 left-1/4 w-20 h-20 rounded-full opacity-20 animate-float"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto text-center">
        <div className="mb-8">
          <img
            src="/GASTER.jpg" // ✅ correct path
            alt="GASTER Logo"
            className="w-32 h-32 mx-auto rounded-full glow-effect animate-pulse-slow object-cover"
          />
        </div>

        <h1 className="text-6xl md:text-8xl font-black gradient-text mb-6 text-glow">
          GASTER
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto">
          You missed $ASTER? Then you were dumb enough to miss $ASSTER? Well, I
          hope you're not being dumb again.
        </p>

        <p className="text-lg text-gray-400 mb-6 max-w-2xl mx-auto">
          "Why hold your gas? What's the point if you can't let it rip on Jupiter? 
          Release the pressure and just buy GASTER!"
        </p>

        <div className="text-sm text-gaster-gold font-mono mb-8 break-all">
          F77heiCGMqqAgLQitiU8cwRTXhdHT5xBLwebjGUypump
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="https://pump.fun/coin/F77heiCGMqqAgLQitiU8cwRTXhdHT5xBLwebjGUypump"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gaster-gold text-gaster-darker px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-all transform hover:scale-105 glow-effect"
          >
            Get GASTER Now
          </a>
          <a
            href="https://pump.fun/coin/F77heiCGMqqAgLQitiU8cwRTXhdHT5xBLwebjGUypump"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-gaster-gold text-gaster-gold px-8 py-4 rounded-full font-bold text-lg hover:bg-gaster-gold hover:text-gaster-darker transition-all"
          >
            View Chart
          </a>
        </div>

        <div className="flex justify-center items-center space-x-8 text-center">
          <div>
            <div className="text-3xl font-bold text-gaster-gold">67B</div>
            <div className="text-sm text-gray-400">Total Trading Volume</div>
          </div>
          <div className="w-px h-12 bg-gaster-gold/30"></div>
          <div>
            <div className="text-3xl font-bold text-gaster-gold flex items-center justify-center">
              <TrendingUp className="w-6 h-6 mr-2" />
              ∞
            </div>
            <div className="text-sm text-gray-400">Gas Potential</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
