import React, { useState } from 'react';
import { MapPin, Clock, Users, Check } from 'lucide-react';

const Booking = () => {
  const [selectedRoute, setSelectedRoute] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedBus, setSelectedBus] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);

  // Mock data
  const routes = [
    { id: 1, from: 'Kalmunai', to: 'Jaffna', distance: '315 km' },
    { id: 2, from: 'Ampara', to: 'Colombu', distance: '480 km' },
    { id: 3, from: 'Kalmunai', to: 'Gall', distance: '480 km' },
    { id: 4, from: 'Kalmunai', to: 'Vavuniya', distance: '340 km' }
  ];

  const times = ['06:00 AM', '09:00 AM', '12:00 PM', '03:00 PM', '06:00 PM', '09:00 PM'];

  const buses = [
    { id: 1, type: 'AC', name: 'MS Luxury Express', price: 4500, seats: 40 },
    { id: 2, type: 'Non-AC', name: 'MS Standard Comfort', price: 2500, seats: 40 },
    { id: 3, type: 'AC', name: 'MS Premium Deluxe', price: 3850, seats: 36 }
  ];

  // Generate seat layout (6 seats per row, 2-2-2 configuration)
  const generateSeatLayout = (totalSeats) => {
    const seats = [];
    const seatsPerRow = 6;
    const rows = Math.ceil(totalSeats / seatsPerRow);
    
    for (let row = 0; row < rows; row++) {
      const rowSeats = [];
      for (let seat = 0; seat < seatsPerRow; seat++) {
        const seatNumber = row * seatsPerRow + seat + 1;
        if (seatNumber <= totalSeats) {
          rowSeats.push({
            number: seatNumber,
            isDriver: row === 0 && (seat === 0 || seat === 1), // First 2 seats of first row
            isAvailable: true
          });
        }
      }
      seats.push(rowSeats);
    }
    return seats;
  };

  const handleSeatClick = (seatNumber) => {
    setSelectedSeats(prev => 
      prev.includes(seatNumber) 
        ? prev.filter(s => s !== seatNumber)
        : [...prev, seatNumber]
    );
  };

  const calculateTotal = () => {
    if (!selectedBus) return 0;
    return selectedBus.price * selectedSeats.length;
  };

  const getSeatClass = (seat) => {
    if (seat.isDriver) return 'bg-yellow-400 cursor-not-allowed';
    if (selectedSeats.includes(seat.number)) return 'bg-green-500 text-white';
    return 'bg-gray-300 hover:bg-gray-400 cursor-pointer';
  };

  return (
    <div className="min-h-screen bg-[#f0ffff] pt-28 px-4 md:px-12 pb-6">
      <div className="max-w-7xl mx-auto">
         {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold  bg-gradient-to-r from-[#008080] to-pink-600 bg-clip-text text-transparent">Book Your Journey</h1>
          <p className="text-gray-600">Select your route, time, and seats for a comfortable travel experience</p>
        </div>


        <div className="grid lg:grid-cols-3 gap-6">
          {/* Selection Panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Route Selection */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center mb-4">
                <MapPin className="text-teal-600 mr-3" size={24} />
                <h2 className="text-xl font-semibold text-gray-800">Select Route</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {routes.map(route => (
                  <div
                    key={route.id}
                    onClick={() => setSelectedRoute(route)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                      selectedRoute.id === route.id
                        ? 'border-teal-500 bg-teal-50'
                        : 'border-gray-200 hover:border-teal-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="font-medium text-gray-800">{route.from} → {route.to}</div>
                    <div className="text-sm text-gray-500">{route.distance}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Time Selection */}
            {selectedRoute && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center mb-4">
                  <Clock className="text-teal-600 mr-3" size={24} />
                  <h2 className="text-xl font-semibold text-gray-800">Select Time</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {times.map(time => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`p-3 rounded-xl border-2 transition-all duration-300 ${
                        selectedTime === time
                          ? 'border-teal-500 bg-teal-50 text-teal-700'
                          : 'border-gray-200 hover:border-teal-300 hover:bg-gray-50'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Bus Selection */}
            {selectedTime && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex items-center mb-4">
                  <Users className="text-teal-600 mr-3" size={24} />
                  <h2 className="text-xl font-semibold text-gray-800">Select Bus</h2>
                </div>
                <div className="space-y-4">
                  {buses.map(bus => (
                    <div
                      key={bus.id}
                      onClick={() => setSelectedBus(bus)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                        selectedBus?.id === bus.id
                          ? 'border-teal-500 bg-teal-50'
                          : 'border-gray-200 hover:border-teal-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-medium text-gray-800">{bus.name}</div>
                          <div className="text-sm text-gray-500">
                            <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                              bus.type === 'AC' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                            }`}>
                              {bus.type}
                            </span>
                            <span className="ml-2">{bus.seats} seats</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-teal-600">${bus.price}</div>
                          <div className="text-sm text-gray-500">per seat</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Seat Selection */}
            {selectedBus && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-6">Select Seats</h2>
                
                {/* Legend */}
                <div className="flex flex-wrap gap-4 mb-6 text-sm">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-gray-300 rounded mr-2"></div>
                    <span>Available</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                    <span>Selected</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-yellow-400 rounded mr-2"></div>
                    <span>Driver</span>
                  </div>
                </div>

                {/* Seat Layout */}
                <div className="bg-gray-100 rounded-xl p-6">
                  <div className="text-center mb-4 text-sm font-medium text-gray-600">Front of Bus</div>
                  <div className="space-y-3 max-w-md mx-auto">
                    {generateSeatLayout(selectedBus.seats).map((row, rowIndex) => (
                      <div key={rowIndex} className="flex justify-center gap-2">
                        {row.map((seat, seatIndex) => (
                          <React.Fragment key={seat.number}>
                            <button
                              onClick={() => !seat.isDriver && handleSeatClick(seat.number)}
                              disabled={seat.isDriver}
                              className={`w-8 h-8 rounded-lg text-xs font-medium transition-all duration-200 transform hover:scale-110 ${getSeatClass(seat)}`}
                            >
                              {seat.number}
                            </button>
                            {/* Aisle space after 2nd and 4th seat */}
                            {(seatIndex === 1 || seatIndex === 3) && <div className="w-4"></div>}
                          </React.Fragment>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">Booking Summary</h3>
              
              {!selectedRoute ? (
                <div className="text-center text-gray-500">
                  <MapPin size={48} className="mx-auto mb-4 opacity-50" />
                  <p>Select a route to start booking</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <div className="text-sm text-gray-600 mb-1">Route</div>
                    <div className="font-medium">{selectedRoute.from} → {selectedRoute.to}</div>
                  </div>

                  {selectedTime && (
                    <div className="border-b pb-4">
                      <div className="text-sm text-gray-600 mb-1">Time</div>
                      <div className="font-medium">{selectedTime}</div>
                    </div>
                  )}

                  {selectedBus && (
                    <div className="border-b pb-4">
                      <div className="text-sm text-gray-600 mb-1">Bus</div>
                      <div className="font-medium">{selectedBus.name}</div>
                      <div className="text-sm text-gray-500">{selectedBus.type}</div>
                    </div>
                  )}

                  {selectedSeats.length > 0 && (
                    <div className="border-b pb-4">
                      <div className="text-sm text-gray-600 mb-1">Selected Seats</div>
                      <div className="font-medium">{selectedSeats.join(', ')}</div>
                      <div className="text-sm text-gray-500">{selectedSeats.length} seat(s)</div>
                    </div>
                  )}

                  {selectedSeats.length > 0 && (
                    <div className="border-b pb-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Total Amount</span>
                        <span className="text-xl font-bold text-teal-600">${calculateTotal()}</span>
                      </div>
                    </div>
                  )}

                  {selectedSeats.length > 0 && (
                    <button className="w-full bg-gradient-to-r from-teal-600 to-teal-700 text-white py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-teal-300">
                      <Check size={20} className="inline-block mr-2" />
                      Confirm Booking
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;