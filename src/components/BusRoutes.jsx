import React from 'react'

export default function BusRoutes() {
  return (
    <div>
     
    <div className="min-h-screen bg-[#f0ffff] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold  bg-gradient-to-r from-[#008080] to-pink-600 bg-clip-text text-transparent flex justify-center">Where Are You Headed? Pick a Route!</h1>
        
        {/* Filter Section */}
        <div className="bg-[#f0ffff] p-6 rounded-lg mt-12 shadow-md mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="start" className="block text-sm font-medium text-gray-700 mb-1">
                From
              </label>
              <input
                type="text"
                id="start"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                placeholder="Starting point"
              />
            </div>
            <div className="flex-1">
              <label htmlFor="end" className="block text-sm font-medium text-gray-700 mb-1">
                To
              </label>
              <input
                type="text"
                id="end"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-teal-500 focus:border-teal-500"
                placeholder="Destination"
              />
            </div>
            <div className="flex items-end">
              <button
                className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Sri Lanka Map with Routes */}
        
          <div className="bg-white p-6 rounded-lg shadow-md mb-8 h-96">
            <h2 className="text-xl font-semibold mb-4 text-center">Bus Routes on Sri Lanka Map</h2>
            <div className="h-full rounded-md overflow-hidden">
              {/* <MapContainer
                center={[7.8731, 80.7718]} // Center of Sri Lanka
                zoom={7}
                style={{ height: '100%', width: '100%' }}
                minZoom={7}
                maxBounds={sriLankaBounds}
                maxBoundsViscosity={1.0}
              > */}
                {/* <TileLayer
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                /> */}
                {/* {filteredRoutes.map((route, idx) => (
                  <React.Fragment key={route.id}>
                    <Polyline
                      positions={route.coordinates}
                      color={routeColors[idx % routeColors.length]}
                      weight={4}
                    /> */}
                    {/* <Marker position={route.coordinates[0]} icon={busIcon}>
                      <Popup> */}
                        <div className="font-bold">route.name</div>
                        <div>Start: route.start</div>
                      {/* </Popup>
                    </Marker> */}
                    {/* <Marker position={route.coordinates[route.coordinates.length - 1]} icon={busIcon}> */}
                      {/* <Popup> */}
                        <div className="font-bold">route.name</div>
                        <div>End: route.end</div>
                      {/* </Popup>
                    </Marker>
                  </React.Fragment>
                ))}
              </MapContainer> */}
            </div>
          </div>
        {/* )} */}

        {/* Bus Route Containers */}
        <div className="space-y-6">
          {/* {filteredRoutes.length > 0 ? (
            filteredRoutes.map((route, idx) => ( */}
              <div  className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">route.name</h2>
                      <p className="text-gray-600">
                        {/* {route.start} to {route.end} • {route.duration} • {route.busType} */}
                      </p>
                    </div>
                    <div className="mt-2 md:mt-0">
                      <span className="inline-block bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                        {/* Fare: {route.fare} */}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <h3 className="text-lg font-semibold mb-3">Route Details</h3>
                    <div className="space-y-3">
                      {/* {route.stops.map((stop, stopIdx) => ( */}
                        <div  className="flex items-start">
                          <div className="flex-shrink-0 mt-1">
                            <div
                              className="h-4 w-4 rounded-full "
                            //     stopIdx === 0
                            //       ? 'bg-green-500'
                            //       : stopIdx === route.stops.length - 1
                            //       ? 'bg-red-500'
                            //       : 'bg-blue-500'
                            //   }`}
                            ></div>
                            
                              <div className="h-8 w-0.5 bg-gray-300 mx-auto"></div>
                         
                          </div>
                          <div className="ml-3">
                            <p className="text-gray-800 font-medium">stop.name</p>
                            <p className="text-gray-500 text-sm">stop.time</p>
                          </div>
                        </div>
                    
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500">
                      Book This Bus
                    </button>
                  </div>
                </div>
              </div>
           
         
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <p className="text-gray-600">No bus routes found matching your criteria.</p>
              <button
                className="mt-4 px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700"
               
              >
                Show All Routes
              </button>
            </div>
         
        </div>
      </div>
    </div>

    </div>
  )
}
