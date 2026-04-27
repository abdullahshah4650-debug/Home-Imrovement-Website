import { useState, useEffect, useRef } from "react";
import { ChevronUp, ChevronDown, Play, Star } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const testimonials = [
  {
    name: "Alexy Queen",
    role: "Happy Client",
    avatar: "/avatar-alexy.jpg",
    title: "Highly recommend Suite Luxury Suite Villa!",
    quote:
      '"After staying at Luxury, I can confidently say it was one of the most luxurious best experiences of luxury villa."',
    rating: 4,
  },
  {
    name: "Jofra Archer",
    role: "Happy Client",
    avatar: "/avatar-jofra.jpg",
    title: "Unforgettable Experience Of Luxury & Comfort!",
    quote:
      '"Celebrated my anniversary at Property Villa, and it was beyond magical. The attention to detail, the of serene."',
    rating: 4,
  },
  {
    name: "Alexy Queen",
    role: "Happy Client",
    avatar: "/avatar-alexy.jpg",
    title: "Perfect Getaway For The Whole Family!",
    quote:
      '"The villa exceeded all our expectations. Every corner was designed with care and the service was impeccable."',
    rating: 5,
  },
  {
    name: "Jofra Archer",
    role: "Happy Client",
    avatar: "/avatar-jofra.jpg",
    title: "A True Five-Star Experience!",
    quote:
      '"From the moment we arrived, we were treated like royalty. The amenities and views were absolutely stunning."',
    rating: 5,
  },
];
const VISIBLE_COUNT = 2;
const AUTO_SLIDE_INTERVAL = 4000;
const StarRating = ({ rating }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i <= rating
            ? "fill-orange-500 text-orange-500"
            : "fill-none text-orange-500"
        }`}
      />
    ))}
  </div>
);

const TestimonialCard = ({ testimonial }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-3">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover bg-gray-200"
          loading="lazy"
        />
        <div>
          <p className="font-semibold text-gray-900 text-sm">
            {testimonial.name}
          </p>
          <p className="text-gray-500 text-xs">{testimonial.role}</p>
        </div>
      </div>
      <span className="text-4xl font-serif text-gray-300 leading-none select-none">
        "
      </span>
    </div>
    <h3 className="font-bold text-gray-900 text-sm mb-2">
      {testimonial.title}
    </h3>
    <p className="text-gray-500 text-sm leading-relaxed mb-3">
      {testimonial.quote}
    </p>
    <StarRating rating={testimonial.rating} />
  </div>
);

const ClientFeedback = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const intervalRef = useRef(null);

  const maxIndex = testimonials.length - VISIBLE_COUNT;

  const startAutoSlide = () => {
    stopAutoSlide();
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, AUTO_SLIDE_INTERVAL);
  };

  const stopAutoSlide = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };
  useEffect(() => {
    startAutoSlide();
    return stopAutoSlide;
  });

  const handleUp = () => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
    startAutoSlide();
  };

  const handleDown = () => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    startAutoSlide();
  };

  const visibleTestimonials = testimonials.slice(
    activeIndex,
    activeIndex + VISIBLE_COUNT,
  );

  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  return (
    <section id="testimonials" className="w-full bg-white overflow-x-hidden">
      <div className="w-full h-1 bg-orange-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div
            data-aos="fade-right"
            data-aos-easing="ease-in-sine"
            className="flex flex-col"
          >
            <span className="inline-block self-start px-4 py-1.5 rounded-full bg-orange-50 text-orange-500 text-xs font-semibold uppercase tracking-wider mb-6">
              Client Feedback
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-gray-900 leading-tight mb-5">
              Hear What Our Client
              <br />
              Say About Property
            </h2>

            <p className="text-gray-500 text-base leading-relaxed max-w-md mb-8">
              Indulge in the epitome of luxury living at Luxury, where every
              amenity is meticulously designed to elevate your lifestyle.
            </p>

            <button className="self-start px-6 py-3 rounded-full bg-gray-900 outline-none  text-white text-sm font-medium hover:opacity-90 transition-opacity mb-10">
              View All Testimonials
            </button>
            <div className="relative rounded-2xl overflow-hidden max-w-md aspect-video bg-gray-100">
              {isVideoPlaying ? (
                <iframe
                  src="/video.mp4"
                  title="Luxury Villa Tour"
                  className="w-full h-full"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              ) : (
                <>
                  <img
                    src="/villa-interior.jpg"
                    alt="Luxury villa interior"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <button
                    onClick={() => setIsVideoPlaying(true)}
                    className="absolute bottom-4 left-4 w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center hover:scale-105 transition-transform"
                  >
                    <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                  </button>
                </>
              )}
            </div>
          </div>
          <div
            data-aos="fade-left"
            data-aos-easing="ease-in-sine"
            className="flex items-center gap-4"
          >
            <div className="flex flex-col gap-6 flex-1 bg-orange-50 rounded-3xl p-6">
              {visibleTestimonials.map((t, i) => (
                <TestimonialCard key={activeIndex + i} testimonial={t} />
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <button
                onClick={handleUp}
                className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center hover:opacity-90 transition-opacity"
              >
                <ChevronUp className="w-5 h-5 text-white" />
              </button>
              <button
                onClick={handleDown}
                className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center hover:opacity-90 transition-opacity"
              >
                <ChevronDown className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientFeedback;
