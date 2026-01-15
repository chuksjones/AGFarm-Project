import React from "react";
import { FaStar } from "react-icons/fa";

import f1 from "../assets/f1.jpg";
import f2 from "../assets/f2.jpg";
import f3 from "../assets/f3.jpg";
import f4 from "../assets/f4.jpg";



const testimonials = [
  {
    image: f1,
    name: "Samuel Okeke",
    role: "Organic Farmer",
    quote:
      "AGFARM transformed the way I farm. Their organic solutions improved my crop yield while preserving soil quality.",
    rating: 5,
    featured: true,
  },
  {
    image: f2,
    name: "Grace Adebayo",
    role: "Livestock Producer",
    quote:
      "The livestock products and guidance from AGFARM have greatly improved animal health and farm productivity.",
    rating: 5,
  },
  {
    image: f3,
    name: "Michael Johnson",
    role: "Agricultural Consultant",
    quote:
      "AGFARM is a trusted partner in sustainable agriculture. Their commitment to innovation is truly impressive.",
    rating: 4,
  },
  {
    image: f4,
    name: "Amina Bello",
    role: "Dairy Farmer",
    quote:
      "Thanks to AGFARM, our dairy production is cleaner, healthier, and more efficient than ever before.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="w-full py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h3 className="text-sm uppercase tracking-widest text-green-600 mb-3">
            Testimonials
          </h3>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Trusted by Farmers & Agriculture Experts
          </h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Real stories from farmers and professionals growing sustainably
            with AGFARM.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {testimonials.map((t, index) => (
            <div
              key={index}
              className={`
                rounded-2xl p-8 flex flex-col transition
                ${t.featured
                  ? "bg-green-700 text-white shadow-xl scale-[1.03]"
                  : "bg-white shadow-sm hover:shadow-lg"}
              `}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`text-sm ${
                      i < t.rating
                        ? t.featured
                          ? "text-yellow-300"
                          : "text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>

              {/* Quote */}
              <p
                className={`italic leading-relaxed flex-1 ${
                  t.featured ? "text-gray-100" : "text-gray-700"
                }`}
              >
                “{t.quote}”
              </p>

              {/* Author */}
              <div
                className={`flex items-center gap-4 mt-8 pt-6 border-t ${
                  t.featured
                    ? "border-green-500"
                    : "border-gray-100"
                }`}
              >
                <img
                  src={t.image}
                  alt={t.name}
                  className="h-14 w-14 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold">
                    {t.name}
                  </h4>
                  <p
                    className={`text-sm ${
                      t.featured ? "text-gray-200" : "text-gray-500"
                    }`}
                  >
                    {t.role}
                  </p>
                </div>
              </div>

              {/* Featured Badge */}
              {t.featured && (
                <span className="mt-6 inline-block text-xs uppercase tracking-widest
                                 text-yellow-300 font-semibold">
                  Featured Testimonial
                </span>
              )}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
    
