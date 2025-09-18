import React from "react";
import { Twitter, MessageCircle, Users, Gamepad2 } from "lucide-react";

const Community = () => {
  const socialLinks = [
    {
      name: "X (Twitter)",
      icon: <Twitter className="w-8 h-8" />,
      description: "Join the X Community",
      followers: "67K Followers",
      link: "https://x.com/i/communities/1968746532766712212",
    },
    {
      name: "Telegram",
      icon: <MessageCircle className="w-8 h-8" />,
      description: "Gas telegram",
      followers: "67K Members",
      link: "https://x.com/i/communities/1968746532766712212",
    },
    {
      name: "Discord",
      icon: <Users className="w-8 h-8" />,
      description: "Gassy Bois",
      followers: "67K Members",
      link: "https://x.com/i/communities/1968746532766712212",
    },
    {
      name: "Reddit",
      icon: <Gamepad2 className="w-8 h-8" />,
      description: "r/GASTER",
      followers: "67 67 67",
      link: "https://x.com/i/communities/1968746532766712212",
    },
  ];

  return (
    <section id="community" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold gradient-text text-center mb-8">
          Join the GASTER Army
        </h2>
        <p className="text-xl text-gray-300 text-center mb-16 max-w-3xl mx-auto">
          Where legends are born and memes become reality
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gaster-darker p-8 rounded-2xl border border-gaster-gold/20 hover:border-gaster-gold/40 transition-all text-center group transform hover:scale-105"
            >
              <div className="w-16 h-16 bg-gaster-gold rounded-full flex items-center justify-center mx-auto mb-6 text-gaster-darker group-hover:bg-yellow-400 transition-colors">
                {social.icon}
              </div>
              <h3 className="text-xl font-bold text-gaster-gold mb-2">
                {social.name}
              </h3>
              <p className="text-gray-300 mb-2">{social.description}</p>
              <p className="text-sm text-gaster-gold font-semibold">
                {social.followers}
              </p>
            </a>
          ))}
        </div>

        <div className="bg-gaster-dark p-8 rounded-2xl border border-gaster-gold/20 text-center">
          <h3 className="text-3xl font-bold gradient-text mb-6">
            Community Stats
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="text-4xl font-bold text-gaster-gold mb-2">6767</div>
              <div className="text-gray-300">Holders</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gaster-gold mb-2">676767</div>
              <div className="text-gray-300">Community Members</div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold gradient-text mb-6">
            Ready to become a GASTERer?
          </h3>
          <button
            onClick={() =>
              window.open(
                "https://pump.fun/coin/F77heiCGMqqAgLQitiU8cwRTXhdHT5xBLwebjGUypump",
                "_blank",
                "noopener,noreferrer"
              )
            }
            className="bg-gaster-gold text-gaster-darker px-12 py-4 rounded-full font-bold text-xl hover:bg-yellow-400 transition-all transform hover:scale-105 glow-effect"
          >
            🚀 Get GASTER Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Community;
