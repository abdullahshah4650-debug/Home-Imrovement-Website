import React, { useState } from "react";
import Button from "./Button";

const CTAsection = () => {
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const validate = () => {
    let err = {};

    if (!form.name.trim()) err.name = "Name is required";

    if (!form.email.trim()) {
      err.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      err.email = "Invalid email format";
    }

    if (!form.message.trim()) {
      err.message = "Message is required";
    } else if (form.message.length < 10) {
      err.message = "Min 10 characters required";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setSuccess(true);

    setForm({ name: "", email: "", message: "" });

    setTimeout(() => {
      setSuccess(false);
      setOpen(false);
    }, 2000);
  };

  return (
    <>
      <section
        className="w-full min-h-100 flex items-center justify-center bg-no-repeat bg-center bg-cover px-4 py-12 sm:py-16"
        style={{
          backgroundImage: "url('/cta_banner.png')",
        }}
      >
        <div className="relative w-full max-w-4xl mx-auto text-center rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-white/40 via-white/10 to-transparent pointer-events-none"></div>

          <div className="relative bg-white/80 backdrop-blur-sm p-6 sm:p-10 md:p-12">
            <h2 className="text-[#224062] text-xl sm:text-2xl md:text-3xl font-bold uppercase leading-snug">
              READY TO REDISCOVER YOUR PLACE?
            </h2>

            <p className="text-[#6B7280] mt-4 text-sm sm:text-base">
              Our team has the skills and experience to handle all aspects of
              your home remodel. Give us a call
              <br className="hidden sm:block" />
              today, and let's turn your idea into reality.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              {/* OPEN FORM */}
              <div onClick={() => setOpen(true)}>
                <Button text="Contact Us" />
              </div>

              <button className="py-2.5 px-4 text-sm sm:text-base text-black bg-white border border-gray-300 rounded-md hover:bg-[#FF7526] hover:text-white transition">
                Call Us at (844) 440-MESH
              </button>
            </div>
          </div>
        </div>
      </section>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md bg-white rounded-xl p-6 relative shadow-2xl">
            <h3 className="text-[#224062] text-xl font-bold mb-4">
              Contact Us
            </h3>

            {success && (
              <div className="mb-3 text-white bg-[#FF7526] p-2 rounded-md text-sm">
                Message sent successfully!
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Name"
                className="w-full border p-2 rounded-md outline-none"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && (
                <p className="text-red-500 text-sm">{errors.name}</p>
              )}
              <input
                type="email"
                placeholder="Email"
                className="w-full border p-2 rounded-md outline-none"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
              <textarea
                placeholder="Message"
                rows="4"
                className="w-full border p-2 rounded-md outline-none"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              {errors.message && (
                <p className="text-red-500 text-sm">{errors.message}</p>
              )}
              <button
                type="submit"
                className="w-full bg-[#224062] text-white py-2 rounded-md hover:bg-[#FF7526] transition focus:outline-none focus:ring-0 active:outline-none"
              >
                Send Message
              </button>
            </form>
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-4 text-gray-500 hover:text-black text-lg"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CTAsection;
