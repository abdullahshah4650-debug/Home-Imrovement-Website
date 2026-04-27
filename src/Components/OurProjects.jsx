import React from "react";
import Button from "./Button";

const services = [
  { title: "Home Additions", image: "/Homeadd.png" },
  { title: "Kitchen Remodeling", image: "/Kitchenadd.png" },
  { title: "Bathroom Remodeling", image: "/Bathremodel.png" },
  { title: "Home Remodeling", image: "/Homeremodel.png" },
];

const WhatWeDo = () => {
  return (
    <section id="whatwedo" className="relative bg-[#f5f5f7] py-5">
      <div className="mx-auto px-6 sm:px-12 md:px-24 lg:px-40 xl:px-60">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#224062] mb-4">
          <span className="text-[#224062] mr-2">|</span> What We Do
        </h2>
        <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
          Mesh Sq is a design build remodeler, specializing in home additions
          and major home remodels. We work with our customers to create
          conceptual drawings that suit their needs, then we convert them into
          architectural blueprints, and finally we build the solution that we
          planned together. You can learn more about our process, see where
          we've done work near you, or look through some photos of real projects
          we've completed for Chicago area families
        </p>
      </div>
      <div className="absolute left-0 right-0 top-[45%] sm:top-[42%] md:top-[39%] h-72 sm:h-96 lg:h-109 bg-orange-500"></div>
      <div
        data-aos="fade-up"
        data-aos-duration="2000"
        className="relative max-w-6xl mx-auto px-4 mt-16 grid grid-cols-1 md:grid-cols-2 gap-10"
      >
        {services.map((item, index) => (
          <div key={index} className="border border-gray-300 p-3">
            <div className="bg-white p-4 shadow-md relative">
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 sm:h-56 lg:h-59 object-cover"
                />
              </div>
              <div className="flex items-center justify-between mt-4">
                <h3 className="text-[#224062] font-semibold text-sm sm:text-base">
                  {item.title}
                </h3>
                <Button text="View More" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-full h-full border border-gray-200 z-[-1]"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhatWeDo;
