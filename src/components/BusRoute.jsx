import { useState } from 'react';
import { MapPin, Bus, Route as  Clock, Users } from 'lucide-react';

const BusRoute = () => {
  const [selectedRoute, setSelectedRoute] = useState(1);
  const [hoveredStop, setHoveredStop] = useState(null);

  // Sri Lanka bus stops with approximate coordinates
  const busStops = {
    'Kalmunai': { coordinates: [450, 700], name: 'Kalmunai' },
    'Batticaloa': { coordinates: [81.7000, 7.7102], name: 'Batticaloa' },
    'Anuradhapura': { coordinates: [80.4037, 8.3114], name: 'Anuradhapura' },
    'Vavuniya': { coordinates: [80.4981, 8.7514], name: 'Vavuniya' },
    'Jaffna': { coordinates: [80.0098, 9.6615], name: 'Jaffna' },
    'Polonnaruwa': { coordinates: [81.0000, 7.9403], name: 'Polonnaruwa' },
    'Puttalam': { coordinates: [79.8283, 8.0362], name: 'Puttalam' },
    'Colombo': { coordinates: [79.8612, 6.9271], name: 'Colombo' },
    'Ampara': { coordinates: [81.6747, 7.2981], name: 'Ampara' },
    'Kandy': { coordinates: [80.6337, 7.2906], name: 'Kandy' }
  };

  // Define the three main routes
  const routes = [
    {
      id: 1,
      name: 'Northern Route',
      description: 'Kalmunai → Batticaloa → Anuradhapura → Vavuniya → Jaffna',
      color: '#10b981', // emerald-500
      stops: ['Kalmunai', 'Batticaloa', 'Anuradhapura', 'Vavuniya', 'Jaffna'],
      duration: '8-10 hours',
      frequency: '3 buses daily'
    },
    {
      id: 2,
      name: 'Western Route',
      description: 'Kalmunai → Batticaloa → Polonnaruwa → Puttalam → Colombo',
      color: '#ec4899', // pink-500
      stops: ['Kalmunai', 'Batticaloa', 'Polonnaruwa', 'Puttalam', 'Colombo'],
      duration: '7-9 hours',
      frequency: '4 buses daily'
    },
    {
      id: 3,
      name: 'Central Route',
      description: 'Kalmunai → Ampara → Kandy → Colombo',
      color: '#0891b2', // cyan-600
      stops: ['Kalmunai', 'Ampara', 'Kandy', 'Colombo'],
      duration: '6-8 hours',
      frequency: '5 buses daily'
    }
  ];

  // Get route lines for visualization
  const getRouteLines = (route) => {
    const lines = [];
    for (let i = 0; i < route.stops.length - 1; i++) {
      const from = busStops[route.stops[i]];
      const to = busStops[route.stops[i + 1]];
      lines.push({
        from: from.coordinates,
        to: to.coordinates
      });
    }
    return lines;
  };

  const selectedRouteData = routes.find(r => r.id === selectedRoute);

  // Convert coordinates to percentage positions on the map image
  const getPositionOnMap = (coordinates) => {
    // Sri Lanka bounds: roughly 79.5°E to 81.9°E, 5.9°N to 9.8°N
    const minLng = 79.5, maxLng = 81.9;
    const minLat = 5.9, maxLat = 9.8;
    
    const x = ((coordinates[0] - minLng) / (maxLng - minLng)) * 100;
    const y = ((maxLat - coordinates[1]) / (maxLat - minLat)) * 100;
    
    return { x: `${x}%`, y: `${y}%` };
  };

  return (
    <div className="bg-[#f0ffff] pt-28 px-4 md:px-12 pb-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <h1 className="text-4xl md:text-5xl font-bold  bg-gradient-to-r from-[#008080] to-pink-600 bg-clip-text text-transparent">Where Are You Headed? Pick a Route!</h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our comprehensive bus network across Sri Lanka. Select a route to view the journey path and stops.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Route Selection Panel */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <Bus className="text-teal-600 mr-2" size={20} />
                Available Routes
              </h2>
              <div className="space-y-3">
                {routes.map(route => (
                  <div
                    key={route.id}
                    onClick={() => setSelectedRoute(route.id)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                      selectedRoute === route.id
                        ? 'border-teal-500 bg-teal-50 shadow-md'
                        : 'border-gray-200 hover:border-teal-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center mb-2">
                      <div 
                        className="w-4 h-4 rounded-full mr-3"
                        style={{ backgroundColor: route.color }}
                      ></div>
                      <h3 className="font-semibold text-gray-800">{route.name}</h3>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{route.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center">
                        <Clock size={12} className="mr-1" />
                        {route.duration}
                      </div>
                      <div className="flex items-center">
                        <Users size={12} className="mr-1" />
                        {route.frequency}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Route Details */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Route Details</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-3"
                    style={{ backgroundColor: selectedRouteData.color }}
                  ></div>
                  <span className="font-medium text-gray-700">{selectedRouteData.name}</span>
                </div>
                <div className="text-sm text-gray-600">
                  <div className="flex items-center mb-2">
                    <Clock size={16} className="mr-2 text-teal-600" />
                    Duration: {selectedRouteData.duration}
                  </div>
                  <div className="flex items-center">
                    <Bus size={16} className="mr-2 text-teal-600" />
                    Frequency: {selectedRouteData.frequency}
                  </div>
                </div>
              </div>
            </div>

            {/* Bus Stops List */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Bus Stops</h3>
              <div className="space-y-2">
                {selectedRouteData.stops.map((stop, index) => (
                  <div 
                    key={stop}
                    className={`flex items-center p-2 rounded-lg transition-all duration-200 ${
                      hoveredStop === stop ? 'bg-teal-50' : ''
                    }`}
                    onMouseEnter={() => setHoveredStop(stop)}
                    onMouseLeave={() => setHoveredStop(null)}
                  >
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-teal-100 text-teal-600 text-xs font-semibold mr-3">
                      {index + 1}
                    </div>
                    <span className="text-gray-700">{stop}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg p-6 h-full">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                  <MapPin className="text-teal-600 mr-2" size={20} />
                  Route Map
                </h2>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-gray-400 rounded-full mr-2"></div>
                    <span className="text-gray-600">Bus Stops</span>
                  </div>
                  <div className="flex items-center">
                    <div 
                      className="w-3 h-1 rounded mr-2"
                      style={{ backgroundColor: selectedRouteData.color }}
                    ></div>
                    <span className="text-gray-600">Route Path</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl  relative overflow-hidden">
                {/* Sri Lanka Map Image */}
                <div className="relative w-full h-full">
                  <img 
                    src="./images/lk.svg"
                    alt="Sri Lanka Map"
                    className="w-full h-full object-cover rounded-lg opacity-80 pt-20"
                    style={{ filter: 'sepia(20%) saturate(120%) hue-rotate(180deg) brightness(110%)' }}
                  />
                  
                  {/* Map Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-100/30 to-cyan-100/30 rounded-lg"></div>
                  
                 
<div className='absolute bottom-0 right-0 -translate-x-24 -translate-y-36 center p-2 bg-red-500 rounded-full h-3 w-3 animate-pulse'></div>
<div className='absolute bottom-2 right-0 -translate-x-24 -translate-y-36 center p-2 bg-green-500 rounded-full h-3 w-3 animate-pulse'></div>
<div className='absolute bottom-0 left-0 translate-x-28 -translate-y-36 center p-2 bg-green-500 rounded-full h-3 w-3 animate-pulse'></div>
<div className='absolute top-0 left-0 translate-x-40 translate-y-28 center p-2 bg-red-600 rounded-full h-3 w-3 animate-pulse'></div>
<div className='absolute top-0 left-0 translate-x-40 translate-y-40 center p-2 bg-red-600 rounded-full h-3 w-3 animate-pulse'></div>
<div className='absolute top-0 left-0 translate-x-44 translate-y-52 center p-2 bg-red-600 rounded-full h-3 w-3 animate-pulse'></div>
<div className='absolute top-0 left-0 translate-x-52 translate-y-64 center p-2 bg-red-600 rounded-full h-3 w-3 animate-pulse'></div>
<div className='absolute top-0 left-28 translate-x-54 translate-y-64 center p-2 bg-green-600 rounded-full h-3 w-3 animate-pulse'></div>

<div className='absolute top-4 left-36 translate-x-54 translate-y-64 center p-2 bg-green-600 rounded-full h-3 w-3 animate-pulse'></div>
<div className='absolute top-12 left-44 translate-x-54 translate-y-64 center p-2 bg-green-600 rounded-full h-3 w-3 animate-pulse'></div>
<div className='absolute top-12 left-52 translate-x-54 translate-y-64 center p-2 bg-green-600 rounded-full h-3 w-3 animate-pulse'></div>

                  {/* Bus Stop Markers */}
                  {selectedRouteData.stops.map((stopName, index) => {
                    const stop = busStops[stopName];
                    const position = getPositionOnMap(stop.coordinates);
                    const isHovered = hoveredStop === stopName;
                    
                    return (
                      <div
                        key={stopName}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                        style={{ left: position.x, top: position.y }}
                        onMouseEnter={() => setHoveredStop(stopName)}
                        onMouseLeave={() => setHoveredStop(null)}
                      >                      
                        
                        {/* Pulse Animation for Active Route */}
                        <div 
                          className="absolute inset-0 rounded-full animate-ping opacity-30"
                          style={{ backgroundColor: selectedRouteData.color }}
                        ></div>
                      </div>
                    );
                  })}
                  
                  {/* Route Title Overlay */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg">
                    <div className="flex items-center">
                      <div 
                        className="w-3 h-3 rounded-full mr-2"
                        style={{ backgroundColor: selectedRouteData.color }}
                      ></div>
                      <span className="font-semibold text-gray-800">{selectedRouteData.name}</span>
                    </div>
                    <div className="text-xs text-gray-600 mt-1">{selectedRouteData.description}</div>
                  </div>
                </div>
              </div>

              {/* Route Summary */}
              <div className="mt-6 grid md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-teal-600">{selectedRouteData.stops.length}</div>
                  <div className="text-sm text-gray-600">Total Stops</div>
                </div>
                <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-pink-600">{selectedRouteData.duration}</div>
                  <div className="text-sm text-gray-600">Journey Time</div>
                </div>
                <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-cyan-600">{selectedRouteData.frequency}</div>
                  <div className="text-sm text-gray-600">Daily Service</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusRoute;