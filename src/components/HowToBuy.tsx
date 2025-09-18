import React from "react";
import { Wallet, DollarSign, Zap, ArrowRightLeft } from "lucide-react";

const HowToBuy = () => {
  const steps = [
    {
      number: 1,
      icon: <Wallet className="w-8 h-8" />,
      title: "Get a Solana Wallet",
      description:
        "Download Phantom, Solflare, or any Solana-compatible wallet. Don't hold your gas - get your wallet ready for the explosion!",
    },
    {
      number: 2,
      icon: <DollarSign className="w-8 h-8" />,
      title: "Buy SOL",
      description:
        "Purchase SOL from any exchange (Coinbase, Binance, Kraken). You'll need SOL to swap for GASTER tokens in your wallet.",
    },
    {
      number: 3,
      icon: <Zap className="w-8 h-8" />,
      title: "Connect to Jupiter",
      description:
        "Visit jup.ag and connect your Solana wallet to access the best swap rates. Time to release the pressure!",
    },
    {
      number: 4,
      icon: <ArrowRightLeft className="w-8 h-8" />,
      title: "Swap SOL for GASTER",
      description:
        "Use Jupiter to swap your SOL for GASTER tokens. Paste the contract address and swap away!",
    },
  ];

  return (
    <section
      id="how-to-buy"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gaster-dark/50 relative overflow-hidden"
    >
      {/* Background gas effects */}
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        aria-hidden="true"
      >
        <div
          className="gas-cloud absolute top-24 left-12 w-36 h-36"
          style={{ animationDelay: "0.5s" }}
        />
        <div
          className="gas-cloud absolute bottom-16 right-16 w-28 h-28"
          style={{ animationDelay: "2.5s" }}
        />
        <div
          className="fart-bubble absolute top-48 right-24 w-[5.5rem] h-16"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="fart-bubble absolute bottom-40 left-20 w-[4.5rem] h-[3.5rem]"
          style={{ animationDelay: "3.5s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold gradient-text text-center mb-8">
          How to Buy $GASTER
        </h2>
        <p className="text-xl text-gray-300 text-center mb-16 max-w-3xl mx-auto">
          Getting your hands on GASTER is easier than explaining why you bought
          it
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="relative mb-6">
                <div className="w-20 h-20 bg-gaster-gold rounded-full flex items-center justify-center mx-auto text-gaster-darker">
                  {step.icon}
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gaster-darker border-2 border-gaster-gold rounded-full flex items-center justify-center text-sm font-bold text-gaster-gold">
                  {step.number}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gaster-gold mb-4">
                {step.title}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gaster-darker p-6 rounded-2xl border border-gaster-gold/20 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-gaster-gold mb-4">
              Contract Address
            </h3>
            <div className="bg-gaster-dark p-4 rounded-lg font-mono text-sm text-gaster-gold break-all">
              F77heiCGMqqAgLQitiU8cwRTXhdHT5xBLwebjGUypump
            </div>
            <button
              onClick={() =>
                window.open(
                  "https://pump.fun/coin/F77heiCGMqqAgLQitiU8cwRTXhdHT5xBLwebjGUypump",
                  "_blank",
                  "noopener,noreferrer"
                )
              }
              className="mt-4 bg-gaster-gold text-gaster-darker px-6 py-3 rounded-full font-bold hover:bg-yellow-400 transition-colors"
            >
              Buy on Pump.fun
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToBuy;
