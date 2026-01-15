import React from "react";
import { GiFarmTractor, GiFarmer } from "react-icons/gi";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import { CiCircleCheck } from "react-icons/ci";

const About = () => {
  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* RIGHT SIDE — IMAGES */}
        <div className="relative flex justify-center lg:justify-start">
          <img
            src={img2}
            alt="Farm landscape"
            className="w-[75%] h-[420px] object-cover rounded-full shadow-lg"
          />

          <img
            src={img3}
            alt="Organic produce"
            className="absolute bottom-[-40px] right-0 w-[45%] h-[260px]
                       object-cover rounded-full shadow-xl border-4 border-white"
          />

          <div className="absolute -top-6 -left-6 h-14 w-14 rounded-full bg-yellow-300 opacity-90" />
        </div>

        {/* LEFT SIDE — CONTENT */}
        <div>
          {/* Brand */}
          <div className="flex items-center gap-2 text-green-600 font-bold text-xl mb-2">
            <GiFarmer />
            AGFARM
            <GiFarmTractor />
          </div>

          <h3 className="text-sm uppercase tracking-wide text-gray-500 mb-2">
            About AGFARM
          </h3>

          <h2 className="text-3xl md:text-4xl font-bold text-green-700 leading-tight">
            Agriculture & Organic Product Farm
          </h2>

          <p className="mt-4 text-gray-600 text-sm md:text-base leading-relaxed">
            AGFARM is dedicated to sustainable agriculture and organic farming
            practices. We believe in nurturing the land while delivering
            high-quality organic products.
          </p>

          {/* FEATURES + STATS */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* FEATURES & FOUNDER */}
            <div className="space-y-4">
              <div className="flex items-center text-gray-700">
                <CiCircleCheck className="text-yellow-600 mr-2 text-lg" />
                Sustainable Farming
              </div>
              <div className="flex items-center text-gray-700">
                <CiCircleCheck className="text-yellow-600 mr-2 text-lg" />
                Organic Products
              </div>
              <div className="flex items-center text-gray-700">
                <CiCircleCheck className="text-yellow-600 mr-2 text-lg" />
                Community Support
              </div>

              <div className="mt-6 border-l-2 border-yellow-600 pl-4">
                <h3 className="font-semibold text-gray-800">
                  Chuks Princewill
                </h3>
                <p className="text-sm text-gray-500">
                  Co-Founder & CEO
                </p>
              </div>
            </div>

            {/* STATS */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-20 w-20 rounded-full border-2 border-green-600
                                flex items-center justify-center">
                  <span className="text-xl font-bold text-green-600">
                    90%
                  </span>
                </div>
                <h3 className="font-medium text-gray-700">
                  Organic Solutions
                </h3>
              </div>

              <div className="flex items-center gap-4">
                <div className="h-20 w-20 rounded-full border-2 border-green-600
                                flex items-center justify-center">
                  <span className="text-xl font-bold text-green-600">
                    86%
                  </span>
                </div>
                <h3 className="font-medium text-gray-700">
                  Quality Agriculture
                </h3>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
