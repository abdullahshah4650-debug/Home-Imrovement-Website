import React from "react";

const Button = ({ text = "Click Me", onClick }) => {
  return (
    <button
      onClick={onClick}
      className="custom-btn px-8 py-3 bg-orange-500 text-white shadow-md transition duration-300 relative overflow-hidden hover:bg-purple-500"
    >
      <style>{`
        .custom-btn::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 0;
          background: linear-gradient(90deg, #FF7526 0%, #784CA9 100%);
          box-shadow: 
            0 -4px 12px rgba(255, 117, 38, 0.5),
            0 -2px 8px rgba(255, 117, 38, 0.3);
          transition: height 0.3s ease;
        }

        .custom-btn:hover::after {
          height: 4px;
        }
      `}</style>

      {text}
    </button>
  );
};

export default Button;
