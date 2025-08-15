import { FaStar } from "react-icons/fa";
import { FaUserAlt } from "react-icons/fa";
import { RiMapPinFill } from "react-icons/ri";

export default function HeroSection_Busbooking() {
  return (
    <div className="bg-[#f0ffff] pt-20 flex flex-col md:flex-row justify-center items-start md:items-center gap-16 py-12">
        {/* left container */}
        <div className=" flex-col justify-start items-center  md:w-1/2 animate-pulse">
            <div className="">
              <img src="./images/bus1.png"/>
            </div>
        </div>

        {/* right container */}
        <div className="w-full md:w-1/2 pr-10 pl-5 md:pl-0 md:pt-6">
        
           {/* 2nd row */}
           {/* Main heading */}
            <div className="pt-0">
              <h1 className="text-5xl lg:text-7xl font-bold  text-[#008080]">
                Book Your
                <span className="block bg-gradient-to-r from-[#008080] to-pink-600 bg-clip-text text-transparent">
                  Bus Journey
                </span>
              </h1>
              <p className="text-sm text-pink-900 italic md:max-w-lg leading-relaxed py-6">
                Experience comfortable and reliable bus travel with our premium booking platform. 
                Find the best routes, compare prices, and book your tickets instantly.
              </p>
            </div>

            {/* Feature highlights */}
            <div className="grid grid-cols-2 gap-4 text-gray-600 text-md">
              <div className="flex items-center space-x-3 animate-bounce">
                <div className="w-2 h-2 bg-pink-700 rounded-full"></div>
                <span>Instant Booking</span>
              </div>
              <div className="flex items-center space-x-3 animate-bounce">
                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                <span>Best Price Guarantee</span>
              </div>
              <div className="flex items-center space-x-3 animate-bounce">
                <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                <span>24/7 Customer Support</span>
              </div>
              <div className="flex items-center space-x-3 animate-bounce">
                <div className="w-2 h-2 bg-green-700 rounded-full"></div>
                <span>Secure Payment</span>
              </div>
            </div>

            {/* 1st row */}
           <div className="mt-10 flex items-center justify-between border border-green-200 bg-green-100 text-xs px-8 py-2 rounded-full md:max-w-lg">
             <div className="flex items-center  text-blue-600 gap-2">
                <FaStar className="w-4 h-4 fill-current" />
                <span className="font-medium">4.9 Rating</span>
              </div>
              <div className="flex items-center  text-cyan-600 gap-2">
                <FaUserAlt className="w-4 h-4" />
                <span className="font-medium">50K+ Travelers</span>
              </div>
              <div className="flex items-center  text-indigo-600 gap-2">
                <RiMapPinFill className="w-4 h-4" />
                <span className="font-medium">200+ Routes</span>
              </div>
           </div>
        </div>

        

    </div>
  )
}
