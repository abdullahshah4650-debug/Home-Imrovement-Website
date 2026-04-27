import React from "react";

const coreValues = [
  {
    id: 1,
    title: "INTEGRITY",
    description: "We act with honesty, transparency, and ethical behavior.",
    icon: "/integrity.svg",
  },
  {
    id: 2,
    title: "QUALITY",
    description:
      "We deliver high-quality craftsmanship, materials, and attention to detail.",
    icon: "/quality.svg",
  },
  {
    id: 3,
    title: "INNOVATION",
    description: "We embrace creativity and cutting-edge solutions.",
    icon: "/innovation.svg",
  },
  {
    id: 4,
    title: "TIMELINESS",
    description: "We adhere to project schedules and deadlines.",
    icon: "/timeliness.svg",
  },
  {
    id: 5,
    title: "CUSTOMER SATISFACTION",
    description: "We focus on client needs and satisfaction.",
    icon: "/customer-satisfaction.svg",
  },
];

const CoreValues = () => {
  return (
    <section className="w-full py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold text-gray-900 mb-12 uppercase tracking-wide">
          Our Core Values
        </h2>

        <div className="flex flex-col gap-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.slice(0, 3).map((value) => (
              <ValueCard key={value.id} value={value} />
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:w-2/3 mx-auto">
            {coreValues.slice(3).map((value) => (
              <ValueCard key={value.id} value={value} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ValueCard = ({ value }) => {
  return (
    <div
      className="group flex flex-col items-center text-center p-8 rounded-2xl bg-gray-100 transition-all duration-300 cursor-default"
      style={{
        boxShadow: "none",
        transition: "box-shadow 0.3s ease, transform 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          "0 12px 40px rgba(120, 76, 169, 0.25), 0 4px 16px rgba(255, 117, 38, 0.2)";
        e.currentTarget.style.transform = "translateY(-6px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Icon circle */}
      <div
        className="mb-6 rounded-full flex items-center justify-center bg-white overflow-hidden"
        style={{
          width: "100px",
          height: "100px",
          boxShadow: "0 4px 16px rgba(120,76,169,0.12)",
        }}
      >
        <img
          src={value.icon}
          alt={value.title}
          className="w-16 h-16 object-contain"
        />
      </div>

      {/* Title */}
      <h3 className="text-base font-extrabold text-gray-900 mb-3 tracking-wider">
        {value.title}
      </h3>

      {/* Divider */}
      <div
        className="w-10 h-0.5 mb-4 rounded-full"
        style={{
          background: "linear-gradient(90deg, #FF7526, #784CA9)",
        }}
      />

      {/* Description */}
      <p className="text-gray-500 text-sm leading-relaxed">
        {value.description}
      </p>
    </div>
  );
};

export default CoreValues;
