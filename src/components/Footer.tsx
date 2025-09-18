import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gaster-darker border-t border-gaster-gold/20 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-6 md:mb-0">
            <img
              src="/GASTER.jpg" // ✅ no /public here
              alt="GASTER Logo"
              className="w-10 h-10 rounded-full glow-effect object-cover"
            />
            <span className="text-2xl font-bold gradient-text">GASTER</span>
          </div>

          <div className="text-center md:text-right">
            <p className="text-gray-400 text-sm mb-2">
              © 2024 GASTER. All rights reserved to BroTheGasOut Inc | Buy GASTER
              or stay poor
            </p>
            <p className="text-xs text-gray-500">
              This is a parody token. Not financial advice. DYOR before you let
              it rip.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gaster-gold/10 text-center">
          <p className="text-gaster-gold font-semibold">
            missed $ASTER? missed $ASSTER? don’t be dumb 3rd time 🤡
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
