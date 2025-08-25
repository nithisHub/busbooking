import { FaStar } from "react-icons/fa";
import { FaUserAlt } from "react-icons/fa";
import { RiMapPinFill } from "react-icons/ri";
import About from "./About";
import Testimoniyal from "./Testimoniyal";
import { motion } from "framer-motion";


export default function HeroSection_Busbooking() {
  return (
    <div className="flex flex-col">
      <div className="bg-[#f0ffff] pt-20 flex flex-col md:flex-row justify-center items-start md:items-center gap-6 md:gap-16 py-12">
        {/* left container */}
        <div className=" flex-col justify-start items-center  md:w-1/2 animate-pulse">
            <div className="">
              <img src="./images/bus1.png"/>
            </div>
        </div>

        {/* right container */}
        <div className=" w-full md:w-1/2 md:pr-10 md:pl-0 md:pt-6">
        
           {/* 2nd row */}
           {/* Main heading */}
            <div className="pt-0 px-6">
              <motion.h1 
              className="text-5xl lg:text-7xl font-bold  text-[#008080]"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
                Book Your
                <motion.span 
                className="block bg-gradient-to-r from-[#008080] to-pink-600 bg-clip-text text-transparent"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                  Bus Journey
                  </motion.span>
                </motion.h1>
              <motion.p 
              className="text-sm text-pink-900 italic md:max-w-lg leading-relaxed py-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
                Experience comfortable and reliable bus travel with our premium booking platform. 
                Find the best routes, compare prices, and book your tickets instantly.
                </motion.p>
            </div>

            {/* Feature highlights */}
             <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <div className="grid grid-cols-2 gap-4 text-gray-600 text-md px-6">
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
            </motion.div>

            {/* 4th row */}
            <motion.span 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, duration: 0.9 }}
              >
           <div className="mx-4 mt-10 flex items-center justify-between border border-green-200 bg-green-100 text-xs px-8 py-2 rounded-full md:max-w-lg">
             <div className="flex flex-col md:flex-row items-center  text-blue-600 gap-2">
                <FaStar className="w-4 h-4 fill-current" />
                <span className="font-medium">4.9 Rating</span>
              </div>
              <div className="flex flex-col md:flex-row items-center  text-cyan-600 gap-2">
                <FaUserAlt className="w-4 h-4" />
                <span className="font-medium">50K+ Travelers</span>
              </div>
              <div className="flex flex-col md:flex-row items-center  text-indigo-600 gap-2">
                <RiMapPinFill className="w-4 h-4" />
                <span className="font-medium">200+ Routes</span>
              </div>
           </div>
           </motion.span>
        </div>
    </div>

    <div>
      <About/>
      <Testimoniyal/>
    </div>
    </div>
  )
}
