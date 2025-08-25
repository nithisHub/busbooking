import { motion } from 'framer-motion';
import { IoLocationOutline } from "react-icons/io5";
import { LuClock2 } from "react-icons/lu";
import { LuShieldCheck } from "react-icons/lu";
import { LuUsers } from "react-icons/lu";

function About() {
  return (
    <div className='bg-[#f0ffff] pt-20 py-12'>
       <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="px-8 md:px-16"
      >
        <motion.div 
          className="bg-white rounded-2xl shadow-xl p-10 text-center mb-12"
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <motion.h1 
            className=" pb-4 text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#008080] to-pink-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            About Our Bus Booking Service
          </motion.h1>
          
          <div className='flex flex-col md:flex-row pt-6 justify-center items-center gap-12'>
            <div className='md:w-3/5 text-left'>
              <motion.p 
            className="text-md text-gray-500 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Welcome to <span className="text-pink-900 font-semibold">Bolt Bus</span>, your
            trusted online platform for booking bus tickets effortlessly. We connect
            passengers to thousands of routes nationwide, making travel convenient,
            fast, and secure.
          </motion.p>

          <motion.p 
            className="text-md text-gray-500 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            Our mission is to simplify bus travel with an easy-to-use interface, real-time
            availability updates, and multiple payment options. Whether you're planning
            a daily commute or a weekend getaway, we ensure a smooth journey every time.
          </motion.p>
          
          <motion.p 
            className="text-md text-gray-500 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            Join thousands of satisfied travelers who trust <span className="text-pink-900 font-semibold">Bolt Bus</span> for their journeys!
          </motion.p>
            </div>
            <div >
              <iframe className=' h-72' src="https://lottie.host/embed/c3447b16-a7fc-48ea-9db4-e79c3e9085d0/lVTr2gQR2t.lottie"></iframe>
            </div>
          </div>
          
          <div className='pt-4 flex flex-col md:flex-row md:gap-6 justify-center items-center'>
            <motion.button 
            className="mt-6 px-24 py-4 bg-[#008080] hover:bg-white text-white font-bold rounded-full border hover:border-[#008080] hover:text-[#008080] transition-all duration-100 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            Explore Routes
          </motion.button>

          <motion.button 
            className="mt-6 px-24 py-4 border border-[#008080] text-[#008080] font-bold rounded-full hover:border-pink-900 hover:text-pink-900 transition-all duration-100 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            Explore Buses
          </motion.button>
          </div>

        </motion.div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div
              className="bg-white flex flex-col justify-center items-center text-center rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
               initial={{ opacity: 0, y: 50 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 1.2 }}
               whileHover={{ scale: 1.05, y: -5 }}
            >
           <div className="w-12 h-12 bg-[#008080] rounded-full flex items-center justify-center mb-4 mx-auto">
                <IoLocationOutline className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Nationwide Coverage</h3>
              <p className="text-gray-600 text-sm">Access to thousands of routes across the country</p>
         </motion.div>
         
          <motion.div
              className="bg-white flex flex-col justify-center items-center text-center rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
               initial={{ opacity: 0, y: 50 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 1.2 }}
               whileHover={{ scale: 1.05, y: -5 }}
            >
           <div className="w-12 h-12 bg-[#008080] rounded-full flex items-center justify-center mb-4 mx-auto">
                <LuClock2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Real-time Updates</h3>
              <p className="text-gray-600 text-sm">Live availability and schedule information</p>
         </motion.div>

         <motion.div
              className="bg-white flex flex-col justify-center items-center text-center rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
               initial={{ opacity: 0, y: 50 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 1.2 }}
               whileHover={{ scale: 1.05, y: -5 }}
            >
           <div className="w-12 h-12 bg-[#008080] rounded-full flex items-center justify-center mb-4 mx-auto">
                <LuShieldCheck className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Secure Booking</h3>
              <p className="text-gray-600 text-sm">Safe and encrypted payment processing</p>
         </motion.div>

          <motion.div
              className="bg-white flex flex-col justify-center items-center text-center rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
               initial={{ opacity: 0, y: 50 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 1.2 }}
               whileHover={{ scale: 1.05, y: -5 }}
            >
           <div className="w-12 h-12 bg-[#008080] rounded-full flex items-center justify-center mb-4 mx-auto">
                <LuUsers className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Trusted Service</h3>
              <p className="text-gray-600 text-sm">Thousands of satisfied customers nationwide</p>
         </motion.div>


         </div>

      </motion.div>
        
    </div>
  )
}

export default About
