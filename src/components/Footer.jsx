import { FaFacebookSquare } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLink } from "react-icons/fa6";
import { LuExternalLink } from "react-icons/lu";

export default function Footer() {
  return (
     <footer className="bg-gradient-to-t from-emerald-700 to-[#f0ffff] text-black px-4 md:px-12">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-12">
        
        {/* Brand */}
        <div>
          <div className=" w-40 text-3xl font-bold bg-gradient-to-r from-[#008080] to-pink-700 bg-clip-text text-transparent font-logoFont flex flex-wrap">MS Express</div>
          <p className="mt-3 text-sm text-muted-foreground text-gray-700">
            Fast, easy, and reliable online bus booking platform.  
            Plan your journeys with comfort and confidence.  
            We connect you to multiple routes and destinations.  
            Enjoy secure payments and instant ticket confirmations.  
            Stay updated with offers and new travel routes.  
            Travel smart, safe, and stress-free with us!
          </p>
        </div>

        {/* Quick Links */}
        <div className="">
          <h3 className="text-xl font-bold  text-pink-900 gap-2 flex items-center">Quick Links <FaLink /></h3>
          <div className="grid grid-cols-2 pt-8 gap-2">
            <a href="/home" className="text-center text-white bg-[#008080] rounded-xl p-2 font-semibold  hover:shadow-md transform hover:scale-105 transition-all duration-300 cursor-pointer">Home</a>
            <a href="/booking" className="text-center text-white bg-[#008080] rounded-xl p-2 font-semibold  hover:shadow-md transform hover:scale-105 transition-all duration-300 cursor-pointer">Booking</a>
            <a href="/route" className="text-center text-white bg-[#008080] rounded-xl p-2 font-semibold  hover:shadow-md transform hover:scale-105 transition-all duration-300 cursor-pointer">Route</a>
            <a href="/buses" className="text-center text-white bg-[#008080] rounded-xl p-2 font-semibold  hover:shadow-md transform hover:scale-105 transition-all duration-300 cursor-pointer">Buses</a>
            <a href="/support" className="text-center text-white bg-[#008080] rounded-xl p-2 font-semibold  hover:shadow-md transform hover:scale-105 transition-all duration-300 cursor-pointer">Support</a>
            <a href="/contact" className="text-center text-white bg-[#008080] rounded-xl p-2 font-semibold  hover:shadow-md transform hover:scale-105 transition-all duration-300 cursor-pointer">Contact</a>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xl font-bold  text-pink-900 gap-2 flex items-center">Subscribe <LuExternalLink /></h3>
          <p className="mt-2 text-sm text-gray-700">
            Get updates on new routes and offers.
          </p>
          <form className="mt-4 flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="rounded-xl p-2"
            />
            <button
              type="submit"
              className="bg-pink-700 text-white text-xs px-4 rounded-xl hover:bg-pink-800 transition-colors duration-200"
            >
              Subscribe
            </button>
          </form>

          {/* Social Links */}
          <div className="flex space-x-4 mt-6">
            <a href="#" className="p-2 hover:text-pink-700  transition-all duration-200 transform hover:scale-110">
              <FaFacebookSquare size={26} />
            </a>
            <a href="#" className="p-2 hover:text-pink-700  transition-all duration-200 transform hover:scale-110">
              <FaTwitterSquare size={26} />
            </a>
            <a href="#" className="p-2 hover:text-pink-700  transition-all duration-200 transform hover:scale-110">
              <FaInstagramSquare size={26} />
            </a>
            <a href="#" className="p-2 hover:text-pink-700  transition-all duration-200 transform hover:scale-110">
              <FaYoutube size={28} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border mt-6 py-4 text-center text-sm text-muted-foreground">
        © BusBooking. All rights reserved.
      </div>
    </footer>
  )
}
