import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
import Button from "./Button";
const Footer = () => {
  const links = ["Home", "What We Do", "Blogs", "Contact Us"];
  const socialLinks = [
    { icon: FaFacebookF, url: "https://www.facebook.com/MeshSqOfficial/" },
    { icon: FaTwitter, url: "https://x.com/MeshSquare" },
    {
      icon: FaLinkedinIn,
      url: "https://www.linkedin.com/company/mesh-sq/?viewAsMember=true",
    },
    { icon: FaInstagram, url: "https://www.instagram.com/meshsq/" },
  ];
  return (
    <footer id="contact" className="w-full bg-[#ede3ff] text-black">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid gap-8 md:gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-6 flex flex-col items-center sm:items-start">
            <div className="flex flex-col items-center sm:items-start gap-4">
              <img className="w-48" src="/logo.png" alt="logo" />
              <div className="h-1 w-50 bg-linear-to-r from-[#4D148C] to-[#FF6600] rounded-full"></div>
            </div>
            <p className="text-base leading-relaxed text-black font-light">
              Home Reservation® Bath & Kitchen is a trusted remodeling franchise
              offering kitchen, bath, and interior renovation services.
            </p>
          </div>
          <div className="space-y-6 flex flex-col items-center ">
            <h3 className="text-xl font-bold tracking-wide">SERVICES</h3>
            <ul className="space-y-3 text-base ">
              {links.map((item, i) => (
                <li key={i}>
                  <a
                    href=""
                    className="text-black hover:text-orange-300 transition duration-300 font-light"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6 flex flex-col">
            <h3 className="text-xl font-bold tracking-wide text-center md:text-left ">
              CONTACT US
            </h3>
            <div className="space-y-4 w-full">
              <p className="text-base text-center md:text-start text-black font-light">
                info@meshsq.com
              </p>
              <button className="w-full sm:w-auto border-2 border-white px-6 py-3 rounded-full text-base font-semibold hover:bg-white hover:text-[#784CA9] transition duration-300 transform">
                Call: (833) 569-MESH
              </button>
            </div>
          </div>
          <div className="space-y-6 flex flex-col items-center sm:items-start">
            <h3 className="text-xl font-bold tracking-wide">CONNECT</h3>
            <div className="flex gap-4 justify-center sm:justify-start">
              {socialLinks.map((item, i) => {
                const Icon = item.icon;
                return (
                  <a
                    key={i}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center border-2 border-white rounded-full cursor-pointer 
                    transition duration-300 transform hover:scale-110 hover:bg-white hover:text-[#784CA9]"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
            <Button text="OWN A FRANCHISE" />
          </div>
        </div>
      </div>
      <hr className="h-1 border-0 bg-linear-to-r from-[#4D148C] to-[#FF6600]" />
      <div className="text-center text-sm py-6 text-black font-light">
        © {new Date().getFullYear()} Home Reservation. All rights reserved.
      </div>
    </footer>
  );
};
export default Footer;
