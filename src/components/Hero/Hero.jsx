import React from "react";
import grocery from "../../assets/grocery.jpg";
import Button from '../Button/Button'

const Hero = () => {
  return (
    <section className="py-10">
      <div className='min-h-screen max-w-[1400px] mx-auto px-10 grid md:grid-cols-2 items-center gap-10'>
        
        {/* Hero Content */}
        <div>
          
          {/* Top Badge */}
          <div className="mb-5">
            <span className="bg-orange-100 text-orange-500 text-lg px-5 py-2 rounded-full">
              Export Best Quality....
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-zinc-800 leading-tight">
            Tasty Organic{" "}
            <span className="text-orange-500">Fruits</span> &{" "}<span className="text-green-500">Veggies</span> In Your City
          </h1>

          {/* Description */}
          <p className="mt-5 text-lg text-zinc-600 leading-relaxed">
            Bred for a high content of beneficial substances. Our products are
            all fresh and healthy.
          </p>

          {/* Button */}
          <button className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-600 transition">
            Shop Now
          </button>
        </div>

        {/* Hero Image */}
        <div>
          <img
            src={grocery}
            alt="Hero"
            className="w-full rounded-xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;