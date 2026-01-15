import img1 from "../assets/img1.jpg";
import { LiaArrowRightSolid } from "react-icons/lia";

const Header = () => {
  return (
    <header
      className="relative w-full min-h-[520px] md:min-h-[640px] lg:min-h-[760px]
                 bg-cover bg-center"
      style={{ backgroundImage: `url(${img1})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content positioned from bottom */}
      <div className="absolute z-10 left-0 right-0 bottom-[30%] md:bottom-[35%] lg:bottom-[28%]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-xl">

          
            {/* Tagline */}
            <div className="inline-block mb-4 px-5 py-2 border border-yellow-300 rounded-full">
              <p className="text-yellow-300 text-xs md:text-sm">
                Building a sustainable future through organic farming
              </p>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight">
              Organic Farming & Agriculture
            </h1>

            {/* Description */}
            <p className="mt-4 text-gray-200 text-sm md:text-base leading-relaxed">
              A platform dedicated to promoting sustainable agricultural
              practices and connecting farmers with resources and markets.
            </p>

            {/* Buttons */}
            <div className="mt-6 flex gap-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-green-800 text-yellow-300 rounded-full hover:bg-green-500 transition">
                Explore Products
                <LiaArrowRightSolid />
              </button>

              <button className="flex items-center gap-2 px-6 py-3 border border-yellow-300 text-yellow-300 rounded-full hover:bg-yellow-300 hover:text-green-900 transition">
                Discover More
                <LiaArrowRightSolid />
              </button>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
