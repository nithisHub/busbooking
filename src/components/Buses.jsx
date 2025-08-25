import { IoSearchOutline } from "react-icons/io5";
import { MdOutlineFilterAlt } from "react-icons/md";
import { MdLocalPhone } from "react-icons/md";
import { RiUser3Fill } from "react-icons/ri";
import { GoClock } from "react-icons/go";
import { GoLocation } from "react-icons/go";
import { CiRoute } from "react-icons/ci";
import { IoWifiSharp } from "react-icons/io5";
import { LuGlassWater } from "react-icons/lu";
import { FaTv } from "react-icons/fa";
import { GiCharging } from "react-icons/gi";
import { FiUsers } from "react-icons/fi";
import { FaRupeeSign } from "react-icons/fa6";
import { FaShieldAlt } from "react-icons/fa";
import { FaHandHoldingHeart } from "react-icons/fa";
import { FaClock } from "react-icons/fa";
import { RiScrollToBottomLine } from "react-icons/ri";

export default function Buses() {
  return (
    <div className="min-h-screen bg-[#f0ffff] pt-20 px-4 md:px-12">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <h1 className="text-4xl md:text-5xl font-bold  bg-gradient-to-r from-[#008080] to-pink-600 bg-clip-text text-transparent">Find Your Perfect Bus</h1>
          </div>
          <p className="text-gray-600 text-sm md:text-lg ">Discover a selection of well-maintained buses designed to meet your travel needs with comfort and reliability.
            Review detailed trip information, pricing, and schedules to make an informed choice for your journey.</p>
        </header>

        {/* one of row */}
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 justify-between text-center pb-10">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-[#008080] mb-1">50K+</div>
                <div className="text-gray-600 text-sm">Happy Customers</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-[#008080] mb-1">500+</div>
                <div className="text-gray-600 text-sm">Daily Routes</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-[#008080] mb-1">4.9★</div>
                <div className="text-gray-600 text-sm">Customer Rating</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-[#008080] mb-1">99.5%</div>
                <div className="text-gray-600 text-sm">On-Time Arrival</div>
              </div>
            </div>

         {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="text-center group shadow shadow-[#008080] rounded-xl py-6 px-4 hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="w-16 h-16 bg-[#008080] backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4  transition-all duration-300">
                <FaShieldAlt className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-black mb-2">100% Safe</h3>
              <p className="text-gray-700">Verified drivers and real-time tracking for your peace of mind</p>
            </div>

            <div className="text-center group shadow shadow-[#008080] rounded-xl py-6 px-4 hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="w-16 h-16 bg-[#008080]  rounded-2xl flex items-center justify-center mx-auto mb-4  transition-all duration-300">
                <FaHandHoldingHeart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-black mb-2">Premium Comfort</h3>
              <p className="text-gray-700">Luxurious seating, AC, and premium amenities for ultimate comfort</p>
            </div>

            <div className="text-center group shadow shadow-[#008080] rounded-xl py-6 px-4 hover:scale-105 transition-all duration-300 cursor-pointer">
              <div className="w-16 h-16 bg-[#008080] backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4  transition-all duration-300">
                <FaClock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-black mb-2">Always On Time</h3>
              <p className="text-gray-700">Punctual departures and arrivals with live schedule updates</p>
            </div>
          </div>

           {/* Scroll Indicator */}
            <div className="flex justify-center text-3xl text-[#008080] rounded-full mt-2 animate-bounce"><RiScrollToBottomLine /></div>
          
   
        {/* Search and Filter Section */}
        <div className="bg-[#f0ffff] rounded-xl shadow-md shadow-gray-300 p-6 mb-8 pt-12">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search by destination..." 
                  className="w-full p-4 pl-12 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                />
                <IoSearchOutline className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
            </div>
            
            {/* Filter Button */}
            <button className="bg-teal-600 text-white px-6 py-4 rounded-lg hover:bg-teal-700 transition-colors flex items-center justify-center gap-2 font-medium">
              <MdOutlineFilterAlt className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>

          {/* Filter Options */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Bus Type</label>
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option>All Types</option>
                <option>AC Buses</option>
                <option>Non-AC Buses</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Departure Time</label>
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option>Any Time</option>
                <option>Morning (6AM-12PM)</option>
                <option>Afternoon (12PM-5PM)</option>
                <option>Evening (5PM-10PM)</option>
                <option>Night (10PM-6AM)</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Price Range</label>
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option>Any Price</option>
                <option>Under ₹500</option>
                <option>₹500-₹1000</option>
                <option>Over ₹1000</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Amenities</label>
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option>All Amenities</option>
                <option>WiFi Available</option>
                <option>Charging Ports</option>
                <option>TV Entertainment</option>
                <option>Water Service</option>
              </select>
            </div>
          </div>
        </div>

        {/* Bus Listings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-8">   
            {/* 1st bus */}
            <div className="bg-[#e0ffff] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 ">
              <div className="relative">
                <img src="./images/a.avif" className="w-full h-48 object-cover"/>
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold text-pink-700 bg-red-100 ">
                 AC Bus
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-bold text-gray-800">MS Deluxe</h2>
                  <span className="bg-pink-100 text-teal-700 px-2 py-1 rounded-lg text-sm font-semibold">
                   TP-AC-101
                  </span>
                </div>
                
                {/* Driver Info */}
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                    <RiUser3Fill className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Driver</p>
                    <p className="font-medium text-gray-800">Rajesh Kumar</p>
                  </div>
                </div>
                
                {/* Contact Info */}
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                    <MdLocalPhone className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Contact Person</p>
                    <p className="font-medium text-gray-800">Anita Sharma (9876543210)</p>
                  </div>
                </div>
                
                {/* Route Info */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <GoClock className="w-4 h-4 text-teal-600" />
                      <p className="text-sm text-gray-600">Departure</p>
                    </div>
                    <p className="font-semibold text-gray-800">6:00 AM</p>
                    <p className="text-sm text-gray-600">Karaitivu</p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <GoLocation className="w-4 h-4 text-teal-600" />
                      <p className="text-sm text-gray-600">Arrival</p>
                    </div>
                    <p className="font-semibold text-gray-800">2:00 PM</p>
                    <p className="text-sm text-gray-600">Jaffna</p>
                  </div>
                </div>
                
                {/* Route Details */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CiRoute  className="w-5 h-5 text-teal-600" />
                    <p className="text-sm text-gray-600 font-medium">Route</p>
                  </div>
                  <p className="text-sm text-gray-700 bg-emerald-100 p-2 rounded-lg">Karaitivu → Batticalo → Vavuniya → Palai → Jaffna</p>
                </div>
                
                {/* Amenities */}
                <div className="mb-4">
                  <p className="text-sm text-gray-600 font-medium mb-2">Amenities</p>
                  <div className="flex flex-wrap gap-2">
                    
                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <IoWifiSharp/>
                       WiFi
                      </span>

                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <GiCharging/>
                       Charging
                      </span>

                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <FaTv/>
                       TV
                      </span>

                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <LuGlassWater/>
                       Water
                      </span>
                   
                  </div>
                </div>
                
                {/* Seats and Price */}
                <div className="flex justify-between items-center mb-4 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <FiUsers className="w-4 h-4 text-teal-600" />
                    <div>
                      <p className="text-sm text-gray-600">Seats Available</p>
                      <p className="font-semibold text-gray-800">24/36</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Price from</p>
                    <div className="flex items-center gap-1">
                      <FaRupeeSign className="w-4 h-4 text-teal-600" />
                      <p className="text-xl font-bold text-teal-600">2999</p>
                    </div>
                  </div>
                </div>
                
                {/* Book Now Button */}
                <button className="w-full bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700 transition-colors font-medium text-lg">
                  Book Now
                </button>
              </div>
            </div>

            {/* 2nd bus */}
            <div className="bg-[#e0ffff] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 ">
              <div className="relative">
                <img src="./images/b.avif" className="w-full h-48 object-cover"/>
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold text-pink-700 bg-red-100 ">
                 AC Bus
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-bold text-gray-800">MS Premium</h2>
                  <span className="bg-pink-100 text-teal-700 px-2 py-1 rounded-lg text-sm font-semibold">
                   TP-AC-102
                  </span>
                </div>
                
                {/* Driver Info */}
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                    <RiUser3Fill className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Driver</p>
                    <p className="font-medium text-gray-800">Vikram Singh</p>
                  </div>
                </div>
                
                {/* Contact Info */}
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                    <MdLocalPhone className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Contact Person</p>
                    <p className="font-medium text-gray-800">Priya Patel (8765432109)</p>
                  </div>
                </div>
                
                {/* Route Info */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <GoClock className="w-4 h-4 text-teal-600" />
                      <p className="text-sm text-gray-600">Departure</p>
                    </div>
                    <p className="font-semibold text-gray-800">10:00 AM</p>
                    <p className="text-sm text-gray-600">Batticalo</p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <GoLocation className="w-4 h-4 text-teal-600" />
                      <p className="text-sm text-gray-600">Arrival</p>
                    </div>
                    <p className="font-semibold text-gray-800">6:00 PM</p>
                    <p className="text-sm text-gray-600">Manner</p>
                  </div>
                </div>
                
                {/* Route Details */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CiRoute  className="w-5 h-5 text-teal-600" />
                    <p className="text-sm text-gray-600 font-medium">Route</p>
                  </div>
                  <p className="text-sm text-gray-700 bg-emerald-100 p-2 rounded-lg">Batticalo →Polanaruva → Vavuniya → Manner</p>
                </div>
                
                {/* Amenities */}
                <div className="mb-4">
                  <p className="text-sm text-gray-600 font-medium mb-2">Amenities</p>
                  <div className="flex flex-wrap gap-2">
                    
                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <IoWifiSharp/>
                       WiFi
                      </span>

                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <GiCharging/>
                       Charging
                      </span>

                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <FaTv/>
                       TV
                      </span>

                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <LuGlassWater/>
                       Water
                      </span>
                   
                  </div>
                </div>
                
                {/* Seats and Price */}
                <div className="flex justify-between items-center mb-4 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <FiUsers className="w-4 h-4 text-teal-600" />
                    <div>
                      <p className="text-sm text-gray-600">Seats Available</p>
                      <p className="font-semibold text-gray-800">12/36</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Price from</p>
                    <div className="flex items-center gap-1">
                      <FaRupeeSign className="w-4 h-4 text-teal-600" />
                      <p className="text-xl font-bold text-teal-600">1800</p>
                    </div>
                  </div>
                </div>
                
                {/* Book Now Button */}
                <button className="w-full bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700 transition-colors font-medium text-lg">
                  Book Now
                </button>
              </div>
            </div>

            {/* 3th bus */}
            <div className="bg-[#e0ffff] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 ">
              <div className="relative">
                <img src="./images/c.avif" className="w-full h-48 object-cover"/>
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold text-pink-700 bg-red-100 ">
                 AC Bus
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-bold text-gray-800">MS Executive</h2>
                  <span className="bg-pink-100 text-teal-700 px-2 py-1 rounded-lg text-sm font-semibold">
                   TP-AC-103
                  </span>
                </div>
                
                {/* Driver Info */}
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                    <RiUser3Fill className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Driver</p>
                    <p className="font-medium text-gray-800">Arun Mehta</p>
                  </div>
                </div>
                
                {/* Contact Info */}
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                    <MdLocalPhone className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Contact Person</p>
                    <p className="font-medium text-gray-800">Neha Gupta (7654321098)</p>
                  </div>
                </div>
                
                {/* Route Info */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <GoClock className="w-4 h-4 text-teal-600" />
                      <p className="text-sm text-gray-600">Departure</p>
                    </div>
                    <p className="font-semibold text-gray-800">7:30 AM</p>
                    <p className="text-sm text-gray-600">Karaitivu</p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <GoLocation className="w-4 h-4 text-teal-600" />
                      <p className="text-sm text-gray-600">Arrival</p>
                    </div>
                    <p className="font-semibold text-gray-800">3:00 PM</p>
                    <p className="text-sm text-gray-600">Colomnbo</p>
                  </div>
                </div>
                
                {/* Route Details */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CiRoute  className="w-5 h-5 text-teal-600" />
                    <p className="text-sm text-gray-600 font-medium">Route</p>
                  </div>
                  <p className="text-sm text-gray-700 bg-emerald-100 p-2 rounded-lg">Karaitivu → Batticalo → Habarana → Silapam → Colombo</p>
                </div>
                
                {/* Amenities */}
                <div className="mb-4">
                  <p className="text-sm text-gray-600 font-medium mb-2">Amenities</p>
                  <div className="flex flex-wrap gap-2">
                    
                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <IoWifiSharp/>
                       WiFi
                      </span>

                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <GiCharging/>
                       Charging
                      </span>

                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <FaTv/>
                       TV
                      </span>

                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <LuGlassWater/>
                       Water
                      </span>
                   
                  </div>
                </div>
                
                {/* Seats and Price */}
                <div className="flex justify-between items-center mb-4 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <FiUsers className="w-4 h-4 text-teal-600" />
                    <div>
                      <p className="text-sm text-gray-600">Seats Available</p>
                      <p className="font-semibold text-gray-800">4/36</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Price from</p>
                    <div className="flex items-center gap-1">
                      <FaRupeeSign className="w-4 h-4 text-teal-600" />
                      <p className="text-xl font-bold text-teal-600">3599</p>
                    </div>
                  </div>
                </div>
                
                {/* Book Now Button */}
                <button className="w-full bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700 transition-colors font-medium text-lg">
                  Book Now
                </button>
              </div>
            </div>

            {/* 4th bus */}
            <div className="bg-[#e0ffff] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 ">
              <div className="relative">
                <img src="./images/d.avif" className="w-full h-48 object-cover"/>
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold text-green-600 bg-green-100 ">
                 NON-AC Bus
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-bold text-gray-800">MS Standard</h2>
                  <span className="bg-pink-100 text-teal-700 px-2 py-1 rounded-lg text-sm font-semibold">
                   TP-NAC-101
                  </span>
                </div>
                
                {/* Driver Info */}
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                    <RiUser3Fill className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Driver</p>
                    <p className="font-medium text-gray-800">Suresh Reddy</p>
                  </div>
                </div>
                
                {/* Contact Info */}
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                    <MdLocalPhone className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Contact Person</p>
                    <p className="font-medium text-gray-800">Rahul Verma (6543210987)</p>
                  </div>
                </div>
                
                {/* Route Info */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <GoClock className="w-4 h-4 text-teal-600" />
                      <p className="text-sm text-gray-600">Departure</p>
                    </div>
                    <p className="font-semibold text-gray-800">8:00 AM</p>
                    <p className="text-sm text-gray-600">Karaitivu</p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <GoLocation className="w-4 h-4 text-teal-600" />
                      <p className="text-sm text-gray-600">Arrival</p>
                    </div>
                    <p className="font-semibold text-gray-800">6:00 PM</p>
                    <p className="text-sm text-gray-600">Colombo</p>
                  </div>
                </div>
                
                {/* Route Details */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CiRoute  className="w-5 h-5 text-teal-600" />
                    <p className="text-sm text-gray-600 font-medium">Route</p>
                  </div>
                  <p className="text-sm text-gray-700 bg-emerald-100 p-2 rounded-lg">Karaitivu → Batticalo → Puttalam → Colombo</p>
                </div>
                
                {/* Amenities */}
                <div className="mb-4">
                  <p className="text-sm text-gray-600 font-medium mb-2">Amenities</p>
                  <div className="flex flex-wrap gap-2">

                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <GiCharging/>
                       Charging
                      </span>

                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <FaTv/>
                       TV
                      </span>

                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <LuGlassWater/>
                       Water
                      </span>
                   
                  </div>
                </div>
                
                {/* Seats and Price */}
                <div className="flex justify-between items-center mb-4 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <FiUsers className="w-4 h-4 text-teal-600" />
                    <div>
                      <p className="text-sm text-gray-600">Seats Available</p>
                      <p className="font-semibold text-gray-800">28/36</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Price from</p>
                    <div className="flex items-center gap-1">
                      <FaRupeeSign className="w-4 h-4 text-teal-600" />
                      <p className="text-xl font-bold text-teal-600">1999</p>
                    </div>
                  </div>
                </div>
                
                {/* Book Now Button */}
                <button className="w-full bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700 transition-colors font-medium text-lg">
                  Book Now
                </button>
              </div>
            </div>

            {/* 5th bus */}
            <div className="bg-[#e0ffff] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 ">
              <div className="relative">
                <img src="./images/e.avif" className="w-full h-48 object-cover"/>
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold text-green-600 bg-green-100 ">
                 NON-AC Bus
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-bold text-gray-800">MS Economy</h2>
                  <span className="bg-pink-100 text-teal-700 px-2 py-1 rounded-lg text-sm font-semibold">
                   TP-NAC-202
                  </span>
                </div>
                
                {/* Driver Info */}
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                    <RiUser3Fill className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Driver</p>
                    <p className="font-medium text-gray-800">Mohan Das</p>
                  </div>
                </div>
                
                {/* Contact Info */}
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                    <MdLocalPhone className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Contact Person</p>
                    <p className="font-medium text-gray-800">Sunita Yadav (5432109876)</p>
                  </div>
                </div>
                
                {/* Route Info */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <GoClock className="w-4 h-4 text-teal-600" />
                      <p className="text-sm text-gray-600">Departure</p>
                    </div>
                    <p className="font-semibold text-gray-800">9:00 AM</p>
                    <p className="text-sm text-gray-600">Karaitivu</p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <GoLocation className="w-4 h-4 text-teal-600" />
                      <p className="text-sm text-gray-600">Arrival</p>
                    </div>
                    <p className="font-semibold text-gray-800">6:00 PM</p>
                    <p className="text-sm text-gray-600">Jaffna</p>
                  </div>
                </div>
                
                {/* Route Details */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CiRoute  className="w-5 h-5 text-teal-600" />
                    <p className="text-sm text-gray-600 font-medium">Route</p>
                  </div>
                  <p className="text-sm text-gray-700 bg-emerald-100 p-2 rounded-lg">Karaitivu → Batticalo → Vavuniya → Palai → Jaffna</p>
                </div>
                
                {/* Amenities */}
                <div className="mb-4">
                  <p className="text-sm text-gray-600 font-medium mb-2">Amenities</p>
                  <div className="flex flex-wrap gap-2">

                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <GiCharging/>
                       Charging
                      </span>

                      <span className="text-xs bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 text-gray-700">
                       <FaTv/>
                       TV
                      </span>
                   
                  </div>
                </div>
                
                {/* Seats and Price */}
                <div className="flex justify-between items-center mb-4 p-3 rounded-lg">
                  <div className="flex items-center gap-2">
                    <FiUsers className="w-4 h-4 text-teal-600" />
                    <div>
                      <p className="text-sm text-gray-600">Seats Available</p>
                      <p className="font-semibold text-gray-800">18/36</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Price from</p>
                    <div className="flex items-center gap-1">
                      <FaRupeeSign className="w-4 h-4 text-teal-600" />
                      <p className="text-xl font-bold text-teal-600">1299</p>
                    </div>
                  </div>
                </div>
                
                {/* Book Now Button */}
                <button className="w-full bg-teal-600 text-white py-3 rounded-lg hover:bg-teal-700 transition-colors font-medium text-lg">
                  Book Now
                </button>
              </div>
            </div>
         
        </div>
      </div>
    </div>
  )
}
