import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { GiFarmer, GiFarmTractor } from "react-icons/gi";

const socialLinks = [
  { icon: <FaFacebookF />, url: "#" },
  { icon: <FaInstagram />, url: "#" },
  { icon: <FaTwitter />, url: "#" },
  { icon: <FaLinkedinIn />, url: "#" },
  { icon: <FaYoutube />, url: "#" },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-gray-900 text-gray-300 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-gray-800">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 text-green-500 font-bold text-xl mb-4">
              <GiFarmer />
              AGFARM
              <GiFarmTractor />
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Promoting sustainable agriculture through organic farming,
              innovation, and community-driven solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {["About Us", "Products", "Services", "Blog", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="hover:text-green-500 transition"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase">
              Services
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                "Organic Farming",
                "Livestock Management",
                "Soil Improvement",
                "Farm Consulting",
                "Sustainable Solutions",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#"
                    className="hover:text-green-500 transition"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase">
              Newsletter
            </h4>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe to receive farming tips and updates.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-2 bg-gray-800 text-sm text-gray-200
                           border border-gray-700 rounded-l-lg focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 text-white
                           rounded-r-lg hover:bg-green-700 transition"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between mt-8 gap-6">

          {/* Copyright */}
          <p className="text-sm text-gray-500">
            © {year} AGFARM. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 w-9 flex items-center justify-center
                           rounded-full bg-gray-800 text-gray-400
                           hover:bg-green-600 hover:text-white transition"
              >
                {social.icon}
              </a>
            ))}
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
