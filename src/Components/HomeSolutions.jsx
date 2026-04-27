import React, { useEffect } from "react";
import Button from "./Button";
import AOS from "aos";
import "aos/dist/aos.css";

const HomeSolutions = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: false });
  }, []);

  return (
    <section
      id="siding"
      className="w-full overflow-x-hidden md:overflow-x-visible"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24 flex flex-col md:flex-row items-center gap-10 md:gap-20">
        <div
          data-aos="fade-up-right"
          className="w-full md:w-1/2 relative group overflow-hidden "
        >
          <img
            className="w-full h-full max-h-125 object-cover transition-transform duration-500 group-hover:scale-105"
            src="/curved_image.png"
            alt=""
          />
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 translate-x-full group-hover:translate-x-0 transition-all duration-700"></div>
        </div>
        <div className="w-full md:w-1/2">
          <h2 className="text-[#224062] text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
            New Siding Create Curb Appeal That Lasts
          </h2>
          <p className="text-gray-600 text-sm sm:text-base md:text-lg my-4 sm:my-6 leading-relaxed">
            Mesh Sq offers an industry-leading selection of low-maintenance
            products that can give your home a beautiful, timeless look while
            improving energy efficiency and increasing resale value.
          </p>
          <Button text="Learn More" />
        </div>
      </div>
      <div className="w-full bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-24 flex flex-col md:flex-row-reverse items-center gap-10 md:gap-20">
          <div
            data-aos="fade-up-left"
            className="w-full md:w-1/2 relative group overflow-hidden "
          >
            <img
              className="w-full h-full max-h-125 object-cover transition-transform duration-500 group-hover:scale-105"
              src="/what_we_do.png"
              alt=""
            />
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 translate-x-full group-hover:translate-x-0 transition-all duration-700"></div>
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-[#224062] text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
              Transform Your Home With Expert Remodeling
            </h2>
            <p className="text-gray-600 text-sm sm:text-base md:text-lg my-4 sm:my-6 leading-relaxed">
              From kitchens to bathrooms, Mesh Sq delivers high-quality
              renovations tailored to your lifestyle. Our expert team combines
              craftsmanship, modern design, and premium materials to create
              spaces that impress and last for years.
            </p>
            <Button text="Learn More" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSolutions;
