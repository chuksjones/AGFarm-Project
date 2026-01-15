import React from "react";
import { GiFarmTractor, GiFarmer } from "react-icons/gi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import img1 from "../assets/img1.jpg";
import img4 from "../assets/img4.jpg";
import img8 from "../assets/img8.jpg";
import img6 from "../assets/img6.png";
import img3 from "../assets/img3.jpg";
import img11 from "../assets/img11.jpg";
import img12 from "../assets/img12.jpg";

const products = [
  {
    image: img4,
    title: "Organic Vegetables",
    description:
      "Fresh, organically grown vegetables harvested with sustainable practices.",
  },
  {
    image: img11,
    title: "Dairy Products",
    description:
      "High-quality dairy products sourced from healthy, naturally raised livestock.",
  },
  {
    image: img8,
    title: "Livestock Farming",
    description:
      "Ethically raised livestock ensuring quality meat and animal welfare.",
  },
  {
    image: img1,
    title: "Farm Equipment",
    description:
      "Reliable modern tools designed to increase productivity and efficiency.",
  },
  {
    image: img12,
    title: "Organic Fertilizers",
    description:
      "Eco-friendly fertilizers that enrich soil and boost crop yield.",
  },
  {
    image: img6,
    title: "Quality Seeds",
    description:
      "Carefully selected seeds for strong growth and high yield.",
  },
  {
    image: img3,
    title: "Sustainable Solutions",
    description:
      "Innovative agricultural solutions built for long-term sustainability.",
  },
];

const Products = () => {
  return (
    <section className="w-full py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center gap-2 text-green-600 font-bold text-xl mb-3">
            <GiFarmer />
            AGFARM
            <GiFarmTractor />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Our Products
          </h2>

          <p className="mt-4 max-w-3xl mx-auto text-gray-600 leading-relaxed">
            We offer a wide range of agricultural products including livestock,
            dairy, seeds, fertilizers, and modern farming equipment to support
            sustainable agriculture.
          </p>
        </div>

        {/* Carousel */}
        <Swiper
          modules={[Pagination, Autoplay]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          spaceBetween={32}
          slidesPerView={4}
          grabCursor
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          className="pb-16"
        >
          {products.map((product, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white rounded-xl shadow-md overflow-hidden
                              hover:shadow-xl transition h-full flex flex-col">
                {/* Image */}
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-52 w-full object-cover"
                />

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold text-green-700">
                    {product.title}
                  </h3>
                  <p className="mt-3 text-sm text-gray-600 leading-relaxed flex-1">
                    {product.description}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom pagination styling */}
        <style>{`
          .swiper-pagination-bullet {
            margin: 30px;
            width: 6px;
            height: 6px;
            background: #22c55e; /* Tailwind yellow-500 */
            opacity: 0.7;
          }
          .swiper-pagination-bullet-active {
            opacity: 1;
            transform: scale(1.2);
          }
        `}</style>
      </div>
    </section>
  );
};

export default Products;
