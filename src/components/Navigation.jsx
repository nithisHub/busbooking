import { Link } from "react-router-dom";
import { IoHome } from "react-icons/io5";
import { IoTicket } from "react-icons/io5";
import { FaMapMarkerAlt } from "react-icons/fa";
import { LuMessageCircleHeart } from "react-icons/lu";
import { FaBusAlt } from "react-icons/fa";
import { FaBell } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { TiArrowSortedDown } from "react-icons/ti";
import React, { useState, useRef, useEffect } from 'react';
import { FiUser } from "react-icons/fi";
import { IoSettingsOutline } from "react-icons/io5";
import { IoIosLogOut } from "react-icons/io";
import { IoMdClose } from "react-icons/io";
import { IoMdMenu } from "react-icons/io";
import { BiSolidMessageRoundedError } from "react-icons/bi";

export default function Navigation() {

  return (
    <div>
  
    <nav className="bg-[#f0ffff] shadow-lg shadow-green-100 border-b border-green-100 top-0 z-50 fixed w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Mobile Menu Button */}
            <button className="md:hidden p-2 text-[#008080] hover:bg-gray-200 text-3xl hover:text-pink-700 transition-colors duration-100 " >
               <IoMdMenu className=" " />
            </button>

          {/* Logo Section */}
          <div className="flex items-center">
            <div className="md:flex hidden items-center justify-center px-3 py-1 rounded-lg ">
              {/* <img  src="./images/bus.png"/> */}
            </div>
            <span className="text-3xl font-bold bg-gradient-to-r from-[#008080] to-pink-700 bg-clip-text text-transparent font-logoFont flex flex-wrap">MS Express</span>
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
                <span>Home</span>
                </button> 

                 <button
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 
                    isActive
                      ? 'bg-pink-100 text-pink-900 shadow-sm'
                      : 'text-gray-600 hover:bg-green-50 hover:text-green-700 hover:cursor-pointer'
                  }`}
                 
                >
                  <FaBusAlt className="h-4 w-4" />
                <span>Buses</span>
                </button> 

                <button
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 
                    isActive
                      ? 'bg-pink-100 text-pink-900 shadow-sm'
                      : 'text-gray-600 hover:bg-green-50 hover:text-green-700 hover:cursor-pointer'
                  }`}
                 
                >   
                  <IoTicket className="h-4 w-4" />
                <span>Booking</span>
                </button> 

                <button
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 
                    isActive
                      ? 'bg-pink-100 text-pink-900 shadow-sm'
                      : 'text-gray-600 hover:bg-green-50 hover:text-green-700 hover:cursor-pointer'
                  }`}
                 
                >
                  <FaMapMarkerAlt className="h-4 w-4" />
                <span>Routes</span>
                </button> 

                <button
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 
                    isActive
                      ? 'bg-pink-100 text-pink-900 shadow-sm'
                      : 'text-gray-600 hover:bg-green-50 hover:text-green-700 hover:cursor-pointer'
                  }`}
                 
                >
                  <BiSolidMessageRoundedError className="h-4 w-4" />
                <span>Support  </span>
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
                <div className="w-8 h-8 bg-pink-600 hover:bg-[#008080] p-2 rounded-full flex items-center justify-center">
                  <FaUser className="h-5 w-5 text-white " />
                </div>
                {/* <TiArrowSortedDown className="`h-4 w-4 transition-transform duration-200 "/>   */}
              </button>            

              {/* User Dropdown Menu */}
                {/*               
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                  User Info
                  <div className="px-4 py-3 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center">
                        <FaUser className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">Nithiharan Arunasalam</p>
                        <p className="text-xs text-gray-500">n96haran@gmail.com</p>
                      </div>
                    </div>
                  </div>

                  Menu Items
                  <div className="py-3 px-6 flex flex-col gap-3">
                      
                      <div className="flex gap-4 text-gray-500 hover:bg-green-100 hover:text-pink-800 items-center p-2"><FiUser/> My Profile</div>
                      <div className="flex gap-4 text-gray-500 hover:bg-green-100 hover:text-pink-800 items-center p-2"><IoSettingsOutline/> Setting</div>
                      <div className="flex gap-4 text-gray-500 hover:bg-green-100 hover:text-pink-800 items-center p-2"><IoIosLogOut/> Logout</div>
                  
                  </div>
                </div>
               */}
              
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
    </nav>
    
    </div>
  )
}
