import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8 bg-gaster-dark/50"
    >
      {/* Background gas effects */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="gas-cloud absolute top-16 right-12 w-40 h-40"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="gas-cloud absolute bottom-20 left-8 w-32 h-32"
          style={{ animationDelay: "3s" }}
        />
        <div
          className="fart-bubble absolute top-32 left-16 w-24 h-[4.5rem]"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="fart-bubble absolute bottom-32 right-20 w-20 h-[3.75rem]"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-5xl font-bold gradient-text mb-8">What is GASTER?</h2>

        <p className="text-xl text-gray-300 mb-12 max-w-4xl mx-auto">
          That gas you’ve been holding at 100% capacity—now you’re borrowing to
          buy higher and finally release the pressure.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gaster-darker p-8 rounded-2xl border border-gaster-gold/20 hover:border-gaster-gold/40 transition-all">
            <div className="w-16 h-16 bg-gaster-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl" role="img" aria-label="gas">
                💨
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gaster-gold mb-4">Gassy by Design</h3>
            <p className="text-gray-300">
              What if GASTER was like ASSTER… what if. We’re building the most
              explosive DeFi experience in crypto history.
            </p>
          </div>

          <div className="bg-gaster-darker p-8 rounded-2xl border border-gaster-gold/20 hover:border-gaster-gold/40 transition-all">
            <div className="w-16 h-16 bg-gaster-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl" role="img" aria-label="rocket">
                🚀
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gaster-gold mb-4">Community Driven</h3>
            <p className="text-gray-300">
              Built by degens, for degens. We don’t just hold gas—we release it
              strategically across the entire crypto ecosystem.
            </p>
          </div>

          <div className="bg-gaster-darker p-8 rounded-2xl border border-gaster-gold/20 hover:border-gaster-gold/40 transition-all">
            <div className="w-16 h-16 bg-gaster-gold rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl" role="img" aria-label="diamond">
                💎
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gaster-gold mb-4">Diamond Hands</h3>
            <p className="text-gray-300">
              Hold your gas until you can’t anymore—then buy more GASTER. Not
              financial advice, just gas advice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
