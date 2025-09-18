import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-gaster-darker/95 backdrop-blur-sm border-b border-gaster-gold/20 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img
              src="/GASTER.jpg" // ✅ correct path (no /public)
              alt="GASTER Logo"
              className="w-10 h-10 rounded-full glow-effect object-cover"
            />
            <span className="text-2xl font-bold gradient-text">GASTER</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#about"
              className="text-gray-300 hover:text-gaster-gold transition-colors"
            >
              About
            </a>
            <a
              href="#how-to-buy"
              className="text-gray-300 hover:text-gaster-gold transition-colors"
            >
              How to Buy
            </a>
            <a
              href="#community"
              className="text-gray-300 hover:text-gaster-gold transition-colors"
            >
              Community
            </a>
            <button
              onClick={() =>
                window.open(
                  "https://pump.fun/coin/F77heiCGMqqAgLQitiU8cwRTXhdHT5xBLwebjGUypump",
                  "_blank",
                  "noopener,noreferrer"
                )
              }
              className="bg-gaster-gold text-gaster-darker px-6 py-2 rounded-full font-semibold hover:bg-yellow-400 transition-colors glow-effect"
            >
              Buy GASTER
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gaster-gold/20">
            <nav className="flex flex-col space-y-4">
              <a
                href="#about"
                className="text-gray-300 hover:text-gaster-gold transition-colors"
              >
                About
              </a>
              <a
                href="#how-to-buy"
                className="text-gray-300 hover:text-gaster-gold transition-colors"
              >
                How to Buy
              </a>
              <a
                href="#community"
                className="text-gray-300 hover:text-gaster-gold transition-colors"
              >
                Community
              </a>
              <button
                onClick={() =>
                  window.open(
                    "https://pump.fun/coin/F77heiCGMqqAgLQitiU8cwRTXhdHT5xBLwebjGUypump",
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
                className="bg-gaster-gold text-gaster-darker px-6 py-2 rounded-full font-semibold hover:bg-yellow-400 transition-colors w-fit"
              >
                Buy GASTER
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
