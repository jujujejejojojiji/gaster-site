import React from "react";

const Features = () => {
  return (
    <section
      id="features"
      className="py-20 px-4 sm:px-6 lg:px-8"
      aria-labelledby="gaster-manifesto"
    >
      <div className="max-w-7xl mx-auto text-center">
        <h2
          id="gaster-manifesto"
          className="text-4xl sm:text-5xl font-bold gradient-text mb-16"
        >
          The GASTER Manifesto
        </h2>
        <div className="bg-gaster-dark p-8 rounded-2xl border border-gaster-gold/20 max-w-4xl mx-auto">
          <p className="text-lg sm:text-xl text-gray-300 leading-relaxed">
            Buy GASTER or stay poor.
          </p>
          <p className="mt-6 text-lg sm:text-xl text-gray-300 leading-relaxed">
            In a world where everyone's holding their breath, we're the ones who
            dare to let it rip. GASTER isn't just a token—it’s a movement. A
            revolution of gas-powered gains that will blow your mind (and your
            portfolio) to the moon.
          </p>
          <p className="mt-6 text-lg sm:text-xl text-gray-300 leading-relaxed">
            Don’t be the person who held their gas so long they missed the
            rocket ship. Join the GASTER army and release your financial
            potential!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;
