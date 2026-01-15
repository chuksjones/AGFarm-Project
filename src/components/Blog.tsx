import React from "react";
import { GiFarmer, GiFarmTractor } from "react-icons/gi";
import { FaCalendarAlt, FaUser } from "react-icons/fa";

import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";

const posts = [
  {
    id: 1,
    title: "The Future of Organic Farming",
    excerpt:
      "Discover how organic farming is shaping sustainable food systems and improving soil health across communities.",
    image: img1,
    author: "Chuks Princewill",
    date: "June 12, 2026",
    featured: true,
  },
  {
    id: 2,
    title: "Sustainable Livestock Management",
    excerpt:
      "Best practices for ethical livestock farming that increases productivity while protecting the environment.",
    image: img2,
    author: "Grace Adebayo",
    date: "June 10, 2026",
  },
  {
    id: 3,
    title: "Improving Crop Yield Naturally",
    excerpt:
      "Natural techniques every farmer should know to boost yield without harming soil quality.",
    image: img3,
    author: "Samuel Okeke",
    date: "June 8, 2026",
  },
   {
    id: 4 ,
    title: "Improving Crop Yield Naturally",
    excerpt:
      "Natural techniques every farmer should know to boost yield without harming soil quality.",
    image: img3,
    author: "Samuel Okeke",
    date: "June 8, 2026",
  },
];

const Blog = () => {
  const featuredPost = posts.find((post) => post.featured);
  const otherPosts = posts.filter((post) => !post.featured);

  return (
    <section className="w-full py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex justify-center items-center gap-2 text-green-600 font-bold text-xl mb-3">
            <GiFarmer />
            AGFARM
            <GiFarmTractor />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            News & Insights
          </h2>
          <p className="mt-4 text-gray-600">
            Stay informed with the latest updates, farming tips, and insights
            from agriculture professionals.
          </p>
        </div>

        {/* Featured Article */}
        {featuredPost && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20 bg-white rounded-2xl shadow-lg overflow-hidden">
            <img
              src={featuredPost.image}
              alt={featuredPost.title}
              className="h-full w-full object-cover"
            />

            <div className="p-10 flex flex-col justify-center">
              <span className="inline-block mb-3 text-xs uppercase tracking-widest text-green-600">
                Featured Article
              </span>

              <h3 className="text-2xl md:text-3xl font-bold text-gray-800">
                {featuredPost.title}
              </h3>

              <p className="mt-4 text-gray-600 leading-relaxed">
                {featuredPost.excerpt}
              </p>

              <div className="flex items-center gap-6 mt-6 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <FaUser /> {featuredPost.author}
                </span>
                <span className="flex items-center gap-2">
                  <FaCalendarAlt /> {featuredPost.date}
                </span>
              </div>

              <button className="mt-8 w-fit px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition">
                Read Full Article
              </button>
            </div>
          </div>
        )}

        {/* Other Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {otherPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden flex flex-col"
            >
              <img
                src={post.image}
                alt={post.title}
                className="h-48 w-full object-cover"
              />

              <div className="p-6 flex flex-col flex-1">
                <h4 className="text-lg font-semibold text-gray-800">
                  {post.title}
                </h4>

                <p className="mt-3 text-sm text-gray-600 flex-1">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between mt-6 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <FaUser /> {post.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaCalendarAlt /> {post.date}
                  </span>
                </div>

                <button className="mt-4 text-sm text-green-600 font-medium hover:underline">
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Blog;
