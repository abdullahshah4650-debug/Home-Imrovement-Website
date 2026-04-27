import React, { useState } from "react";
import Button from "./Button";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
const [isOpen, setIsOpen] = useState(false);
const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "What We Do", href: "#whatwedo" },
    { name: "Siding", href: "#siding" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Blog", path: "/blog" },
    { name: "Contact Us", href: "#contact" },
  ];
  const handleScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setIsOpen(false);
  };
  const navigate = useNavigate();
  const handleClick = (e, link) => {
    if (link.path) {
      e.preventDefault();
      navigate(link.path);
    } else {
      handleScroll(e, link.href);
    }
    setIsOpen(false);
  };
  return (
    <>
      <section
        id="home"
        className="w-full min-h-screen relative"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('/first_banner.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="w-full py-3 backdrop-blur-xl bg-white/50 border-b-4 border-transparent">
          <div className="w-full max-w-7xl mx-auto flex flex-row justify-between items-center py-3 px-4">
            <div className="shrink-0">
              <img
                src="/logo.png"
                alt="Logo"
                className="h-8 sm:h-10 md:h-12 w-auto"
              />
            </div>
            <div className="hidden md:flex">
              <ul className="flex flex-row items-center gap-3 lg:gap-5">
                {navLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href || link.path}
                      onClick={(e) => handleClick(e, link)}
                      className="relative pb-1 group text-gray-800 hover:text-black transition-colors text-sm lg:text-base"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="hidden md:flex">
              <Button text="Free, No-Pressure Estimate" />
            </div>
            <div className="md:hidden flex items-center pr-2">
              <button
                onClick={toggleMenu}
                className="relative w-6 h-6 flex flex-col justify-between items-center z-50"
              >
                <span
                  className={`block w-full h-0.5 bg-gray-800 transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`}
                ></span>
                <span
                  className={`block w-full h-0.5 bg-gray-800 transition-all duration-300 ${isOpen ? "opacity-0" : ""}`}
                ></span>
                <span
                  className={`block w-full h-0.5 bg-gray-800 transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
                ></span>
              </button>
            </div>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden w-full absolute backdrop-blur-xl bg-white border-b shadow-lg z-100">
            <ul className="flex flex-col items-start p-4">
              {navLinks.map((link, index) => (
                <li
                  key={index}
                  className="w-full py-3 border-b border-gray-300"
                >
                  <a
                    href={link.href || link.path}
                    onClick={(e) => handleClick(e, link)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="w-full pt-4 mt-4 border-t border-gray-300/30">
                <div className="px-2 py-2">
                  <Button />
                </div>
              </li>
            </ul>
          </div>
        )}
        <div className="items-center text-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/7 text-white">
          <h1 className="text-5xl mb-5 uppercase font-extrabold">
            Premier Home Remodeling
          </h1>
          <p className="text-2xl mb-5">
            DESIGN-BUILD | BATHROOMS | KITCHENS & More
          </p>
          <Button text="Our Services" />
        </div>
      </section>
    </>
  );
};
export default Navbar;
                  