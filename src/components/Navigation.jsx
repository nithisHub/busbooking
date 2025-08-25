import { IoHome } from "react-icons/io5";
import { IoTicket } from "react-icons/io5";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaBusAlt } from "react-icons/fa";
import { FaBell } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import React, { useState, useRef, useEffect } from 'react';
import { FiUser } from "react-icons/fi";
import { IoSettingsOutline } from "react-icons/io5";
import { IoIosLogOut } from "react-icons/io";
import { BiSolidMessageRoundedError } from "react-icons/bi";
import HeroSection_Busbooking from "./HeroSection_Busbooking";
import Buses from "./Buses";
import { motion } from "framer-motion";
import Booking from "./Booking";
import BusRoute from "./BusRoute";
import Support from "./Support";
import LoginSignup from "./LoginSignup";
import { FiSearch, FiMenu, FiX } from 'react-icons/fi';


export default function Navigation() {
  const [currentPage,updatePage]=useState('herosection')

  const handleNavigation=(e,targetPage)=>{
    e.preventDefault();
    updatePage(targetPage);
  }

  const [currentProfile,setUpdateProfile]=useState(false);
  const handleClickProfile=()=>{
    setUpdateProfile(!currentProfile);
  }

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div>
  <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{duration: 0.6 }}
      className="bg-[#f0ffff] shadow-lg shadow-green-100 border-b border-green-100 top-0 z-50 fixed w-full"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={toggleMobileMenu}  className="md:hidden p-2 text-[#008080] hover:bg-gray-200 text-3xl hover:text-pink-700 transition-colors duration-100 " >
               {isMobileMenuOpen ? (
                <FiX className="w-6 h-6" />
              ) : (
                <FiMenu className="w-6 h-6" />
              )}
            </button>
            
            <div className="md:hidden absolute">
            <div className="ralative flex justify-between items-center bg-white border-gray-200">
              {/* mobile menu */}
            {isMobileMenuOpen && (
            <div className="md:hidden flex justify-start items-start w-40">
              <div className="py-3 flex justify-between items-center bg-white border-t border-gray-200">
                {/* left mobile items */}
              <div className=' '>

              <a onClick={(e)=>handleNavigation(e,'herosection')}  className='w-full relative inline-block group py-4 ps-8 hover:bg-[#f0ffff] text-[#008080]  hover:text-pink-900 '> 
                <div  className='font-semibold text-sm uppercase cursor-pointer'>
                  home
                </div> 
                <span class="absolute left-0 bottom-0 w-full  h-0.5 bg-gradient-to-l from-[#008080] to-pink-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"></span>
              </a>

              <a onClick={(e)=>handleNavigation(e,'buses')} className='w-full relative inline-block group py-4 ps-8 hover:bg-[#f0ffff] text-[#008080]  hover:text-pink-900 '> 
                <div  className='font-semibold text-sm uppercase cursor-pointer'>
                  buses
                </div> 
                <span class="absolute left-0 bottom-0 w-full  h-0.5 bg-gradient-to-l from-[#008080] to-pink-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"></span>
              </a>


              <a onClick={(e)=>handleNavigation(e,'booking')} className='w-full relative inline-block group py-4 ps-8 hover:bg-[#f0ffff] text-[#008080]  hover:text-pink-900 '> 
                <div  className='font-semibold text-sm uppercase cursor-pointer'>
                  booking
                </div> 
                <span class="absolute left-0 bottom-0 w-full  h-0.5 bg-gradient-to-l from-[#008080] to-pink-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"></span>
              </a>

              <a onClick={(e)=>handleNavigation(e,'busroute')} className='w-full relative inline-block group py-4 ps-8 hover:bg-[#f0ffff] text-[#008080]  hover:text-pink-900 '> 
                <div  className='font-semibold text-sm uppercase cursor-pointer'>
                  routes
                </div> 
                <span class="absolute left-0 bottom-0 w-full  h-0.5 bg-gradient-to-l from-[#008080] to-pink-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"></span>
              </a>


              <a onClick={(e)=>handleNavigation(e,'support')} className='w-full relative inline-block group py-4 ps-8 hover:bg-[#f0ffff] text-[#008080]  hover:text-pink-900 '> 
                <div  className='font-semibold text-sm uppercase cursor-pointer'>
                 support
                </div> 
                <span class="absolute left-0 bottom-0 w-full  h-0.5 bg-gradient-to-l from-[#008080] to-pink-400 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"></span>
              </a>

              
              </div>
              </div>
            </div>
            )}

              </div>
              </div>
            </div>
          {/* Logo Section */}
          <div className="flex items-center">
            <div className="md:flex hidden items-center justify-center px-3 py-1 rounded-lg ">
              {/* <img  src="./images/bus.png"/> */}
            </div>
            <a onClick={(e)=>handleNavigation(e,'herosection')} className="text-3xl font-bold bg-gradient-to-r from-[#008080] to-pink-700 bg-clip-text text-transparent font-logoFont flex flex-wrap cursor-pointer">MS Express</a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">

                <button
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 
                    isActive
                      ? 'bg-pink-100 text-pink-900 shadow-sm'
                      : 'text-gray-600 hover:bg-green-50 hover:text-green-700 hover:cursor-pointer'
                  }`}
                 
                >
                  <IoHome className="h-4 w-4" />
                <a onClick={(e)=>handleNavigation(e,'herosection')}>Home</a>
                </button> 

                 <button
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 
                    isActive
                      ? 'bg-pink-100 text-pink-900 shadow-sm'
                      : 'text-gray-600 hover:bg-green-50 hover:text-green-700 hover:cursor-pointer'
                  }`}
                 
                >
                  <FaBusAlt className="h-4 w-4" />
                <a onClick={(e)=>handleNavigation(e,'buses')}>Buses</a>
                </button> 

                <button
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 
                    isActive
                      ? 'bg-pink-100 text-pink-900 shadow-sm'
                      : 'text-gray-600 hover:bg-green-50 hover:text-green-700 hover:cursor-pointer'
                  }`}
                 
                >   
                  <IoTicket className="h-4 w-4" />
                <a onClick={(e)=>handleNavigation(e,'booking')}>Booking</a>
                </button> 

                <button
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 
                    isActive
                      ? 'bg-pink-100 text-pink-900 shadow-sm'
                      : 'text-gray-600 hover:bg-green-50 hover:text-green-700 hover:cursor-pointer'
                  }`}
                 
                >
                  <FaMapMarkerAlt className="h-4 w-4" />
                <a onClick={(e)=>handleNavigation(e,'busroute')}>Routes</a>
                </button> 

                <button
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 
                    isActive
                      ? 'bg-pink-100 text-pink-900 shadow-sm'
                      : 'text-gray-600 hover:bg-green-50 hover:text-green-700 hover:cursor-pointer'
                  }`}
                 
                >
                  <BiSolidMessageRoundedError className="h-4 w-4" />
                <a onClick={(e)=>handleNavigation(e,'support')}>Support  </a>
                </button> 

          </div>

          {/* Right Section - Search, Notifications, User */}
          <div className="flex items-center space-x-4">
            
            {/* Notifications */}
            <button
              className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
            >
              <FaBell className="h-6 w-6" />
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-pink-500 text-white text-xs rounded-full flex items-center justify-center">
                 3
                </span>
            </button>    

            {/* User Dropdown */}
            <div className="relative" >
              <button
                className="flex items-center space-x-2 p-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
              >
                <button onClick={handleClickProfile} className="w-8 h-8 bg-pink-600 hover:bg-[#008080] p-2 rounded-full flex items-center justify-center">
                  <FaUser className="h-5 w-5 text-white " />
                </button>
              
              </button>            

              {/* User Dropdown Menu */}
                              
               {currentProfile && (
                 <div className="absolute py-6 right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center">
                        <FaUser className="h-6 w-6 text-white" />
                      </div>
                      <div className="cursor-pointer">
                        <p className="text-sm font-medium text-gray-800">Nithiharan Arunasalam</p>
                        <p className="text-xs text-gray-500">n96haran@gmail.com</p>
                      </div>
                    </div>
                  </div>

                  <div className="py-3 px-6 flex flex-col gap-3">
                      
                      <div className="flex gap-4 text-gray-500 hover:bg-green-100 hover:text-pink-800 items-center p-2 cursor-pointer"><FiUser/> My Profile</div>
                      <div className="flex gap-4 text-gray-500 hover:bg-green-100 hover:text-pink-800 items-center p-2 cursor-pointer"><IoSettingsOutline/> Setting</div>
                      <a onClick={(e)=>handleNavigation(e,'loginsignup')} className="flex gap-4 text-gray-500 hover:bg-green-100 hover:text-pink-800 items-center p-2 cursor-pointer"><IoIosLogOut/> Logout</a>
                  
                  </div>
                </div>
                )}
              
            </div>

          </div>
        </div>

        {/* Mobile Navigation */}
       
          <div className="md:hidden border-t border-gray-200 py-4">
            <div className="space-y-2">
              
                
                {/* return (
                  <button
                    key={item.id}
                    onClick={() => handleNavigationClick(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-pink-100 text-pink-700 border-r-4 border-pink-500'
                        : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                ); */}
             
            </div>
          </div>
       
      </div>
    </motion.nav>
    
    {currentPage === 'herosection' && <HeroSection_Busbooking/>}
    {currentPage === 'buses' && <Buses/>}
    {currentPage === 'booking' && <Booking/>}
     {currentPage === 'busroute' && <BusRoute/>}
     {currentPage === 'support' && <Support/>}
     {currentPage === 'loginsignup' && <LoginSignup/>}
   
    </div>
  )
}
