import { FaStarHalf } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";
import { IoShareSocialSharp } from "react-icons/io5";

export default function Testimoniyal() {
  return (
      <section className="md:px-12 px-4 py-12 bg-[#f0ffff]">
        <div className="px-6">
          <motion.h2 
            className="flex justify-center pb-4 text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#008080] to-pink-600 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            What Our Travelers Say
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
              <motion.div
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay:2*0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="flex items-center mb-4">
                  <img
                    src="./images/1.jpg"
                    alt="human"
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">Sarah Johnson</h4>
                    <div className="flex">
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStarHalf className="w-4 h-4 text-yellow-400 fill-current" />
                     
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"Amazing service! Booking was so easy and the bus was comfortable."</p>
              </motion.div>

               <motion.div
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay:2*0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="flex items-center mb-4">
                  <img
                    src="./images/2.jpg"
                    alt="human"
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">Mike Chen</h4>
                    <div className="flex">
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       {/* <FaStar className="w-4 h-4 text-yellow-400 fill-current" /> */}
                       <FaStarHalf className="w-4 h-4 text-yellow-400 fill-current" />
                     
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"'Best bus booking platform. Always on time and great customer service."</p>
              </motion.div>

               <motion.div
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay:2*0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="flex items-center mb-4">
                  <img
                    src="./images/3.jpg"
                    alt="human"
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">Emily Rodriguez</h4>
                    <div className="flex">
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       {/* <FaStarHalf className="w-4 h-4 text-yellow-400 fill-current" /> */}
                     
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"Convenient, reliable, and affordable. My go-to for all bus travel!"</p>
              </motion.div>

               <motion.div
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay:2*0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="flex items-center mb-4">
                  <img
                    src="./images/4.png"
                    alt="human"
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">Karthik S</h4>
                    <div className="flex">
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       {/* <FaStarHalf className="w-4 h-4 text-yellow-400 fill-current" /> */}
                     
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"Super quick and hassle-free booking. I got my tickets in just a few clicks!"</p>
              </motion.div>

              <motion.div
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay:2*0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="flex items-center mb-4">
                  <img
                    src="./images/5.png"
                    alt="human"
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">Anitha R</h4>
                    <div className="flex">
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       {/* <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" /> */}
                       <FaStarHalf className="w-4 h-4 text-yellow-400 fill-current" />
                     
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"Amazing service! Booking was so easy and the bus was comfortable."</p>
              </motion.div>

              <motion.div
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay:2*0.2 }}
                whileHover={{ y: -10 }}
              >
                <div className="flex items-center mb-4">
                  <img
                    src="./images/6.png"
                    alt="human"
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">Divya M</h4>
                    <div className="flex">
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       <FaStar className="w-4 h-4 text-yellow-400 fill-current" />
                       {/* <FaStar className="w-4 h-4 text-yellow-400 fill-current" /> */}
                       <FaStarHalf className="w-4 h-4 text-yellow-400 fill-current" />
                     
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"User-friendly website and excellent customer support. Highly recommended!"</p>
              </motion.div>
            
          </div>
          {/* testimoniyal CTA               */}
          <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-12"
        >
          <div className="transform hover:scale-105 transition-all duration-300 cursor-pointer relative overflow-hidden rounded-2xl bg-white p-6 sm:p-8 shadow-sm">
            <div className="absolute inset-0 bg-cyan-100/60" />
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900">
                  Ready to start your journey?
                </h3>
                <p className="text-gray-600">Join thousands of riders who book buses with ease.</p>
              </div>
              <div className="flex flex-col md:flex-row gap-3 pt-6 md:pt-0">
                <a
                  href="#book-now"
                  className="inline-flex justify-center items-center gap-2 rounded-xl bg-[#008080] px-4 py-2.5 text-white font-semibold shadow hover:shadow-md transform hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  Book Now <FaArrowRight className="h-4 w-4" />
                </a>
                <button
                  className="inline-flex  justify-center items-center gap-2 rounded-xl bg-white border border-[#008080] px-4 py-2.5 text-[#008080] font-semibold shadow-sm hover:bg-gray-50 transform hover:scale-105 transition-all duration-300 cursor-pointer"
                  onClick={() => {
                    alert("Thanks for sharing your story!");
                  }}
                >
                  <IoShareSocialSharp  className="h-4 w-4" /> Share Your Story
                </button>
              </div>
            </div>
          </div>
        </motion.div>
        </div>
      </section>
  )
}
