
import { Phone, Mail, MapPin, Headphones, Clock, Shield } from 'lucide-react';


export default function Support() {
  const busContacts = [
    {
      type: "MS Deluxe",
      driver: "John Doe - +94 712345678",
      assistant: "Mike Smith - +94 712345679",
    },
    {
      type: "MS Premium", 
      driver: "Ali Khan - +94 712345680",
      assistant: "Sara Lee - +94 712345681",
    },
    {
      type: "MS Executive",
      driver: "David Brown - +94 712345682", 
      assistant: "Emma White - +94 712345683",
    },
    {
      type: "MS Standard",
      driver: "Kumar Raj - +94 712345684",
      assistant: "Anita Roy - +94 712345685",
    },
    {
      type: "MS Economy",
      driver: "Kumar Raj - +94 712345684",
      assistant: "Anita Roy - +94 712345685",
    },
    {
      type: "MS Mini Bus",
      driver: "Kumar Raj - +94 712345684",
      assistant: "Anita Roy - +94 712345685",
    },

  ];

  return (
    <section className="bg-[#f0ffff] min-h-screen py-12 px-6 pt-28">
      <div className="max-w-5xl mx-auto">
        
        <div className="text-center pb-8">
            <h1 className="text-4xl md:text-5xl font-bold  bg-gradient-to-r from-[#008080] to-pink-600 bg-clip-text text-transparent pb-6 text-center" >
          Support & Contact
        </h1>
        <span className='text-gray-600 max-w-2xl mx-auto'> Get in touch with our head office or connect with bus drivers and assistants for your journey.</span>
        </div>

        {/* Hero Section */}
      <div className="max-w-6xl mx-auto mb-16">
        <div className="relative bg-gradient-to-br from-[#008080] to-[#006666] rounded-3xl overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative px-8 py-16 text-center text-white">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full">
                <Headphones size={48} className="text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              We're Here to Help
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
              Get instant support from our dedicated team. Whether you need assistance with bookings, 
              have questions about our services, or need emergency help during your journey.
            </p>
            
            {/* Feature Cards */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <Clock size={32} className="mx-auto mb-4 text-white" />
                <h3 className="text-lg font-semibold mb-2">24/7 Support</h3>
                <p className="text-white/80 text-sm">Round-the-clock assistance for all your travel needs</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <Phone size={32} className="mx-auto mb-4 text-white" />
                <h3 className="text-lg font-semibold mb-2">Direct Contact</h3>
                <p className="text-white/80 text-sm">Speak directly with drivers and assistants</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <Shield size={32} className="mx-auto mb-4 text-white" />
                <h3 className="text-lg font-semibold mb-2">Emergency Help</h3>
                <p className="text-white/80 text-sm">Immediate assistance during emergencies</p>
              </div>
            </div>
          </div>
        </div>
      </div>


        {/* Main Office */}
        <div className="bg-pink-100 p-8 rounded-xl shadow-lg mb-10 border border-pink-200">
          <h2 className="text-2xl font-semibold mb-6 text-pink-900 flex items-center">
            <MapPin className="mr-3" size={24} />
            Head Office
          </h2>
          <div className="space-y-3 text-pink-800">
            <p className="flex items-center">
              <MapPin className="mr-3 text-pink-600" size={18} />
              Main Street, Colombo, Sri Lanka
            </p>
            <p className="flex items-center">
              <Phone className="mr-3 text-pink-600" size={18} />
              +94 711234567
            </p>
            <p className="flex items-center">
              <Mail className="mr-3 text-pink-600" size={18} />
              support@msexpress.lk
            </p>
          </div>
        </div>

        {/* Bus Contacts */}
        <div className="grid md:grid-cols-2 gap-6">
          {busContacts.map((bus, index) => (
            <div
              key={index}
              className="text-[#008080] p-6 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105  shadow-[#006666]"
            >
              <h3 className="text-xl font-bold mb-4 pb-2 border-b border-white/30">
                {bus.type}
              </h3>
              <div className="space-y-2">
                <p className="flex items-center">
                  <Phone className="mr-2" size={16} />
                  <span className="font-medium">Driver:</span> 
                  <span className="ml-2">{bus.driver}</span>
                </p>
                <p className="flex items-center">
                  <Phone className="mr-2" size={16} />
                  <span className="font-medium">Assistant:</span>
                  <span className="ml-2">{bus.assistant}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Information */}
        <div className="mt-10 text-center">
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-md border border-[#008080]/20">
            <p className="text-[#008080] font-medium">
              For immediate assistance, please contact the respective bus driver or assistant.
              <br />
              Emergency contact: +94 711234567 (24/7 available)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}