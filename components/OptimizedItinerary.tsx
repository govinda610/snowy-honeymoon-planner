import React from 'react';
import { OptimizedTrip } from '../utils/routePlanner';
import { Plane, Car, MapPin, Calendar, Download, Hotel, Utensils, Info, Lightbulb, BedDouble } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';
import ImageWithFallback from './ImageWithFallback';

interface Props {
  trip: OptimizedTrip;
}

export default function OptimizedItinerary({ trip }: Props) {
  if (!trip || trip.legs.length === 0) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-indigo-50 animate-fade-in-up">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold mb-2">Your Optimized Journey</h2>
          <p className="opacity-90">Starting from: <span className="font-bold">{trip.originCity}</span></p>
          <p className="opacity-80 text-sm mt-1">{trip.summary}</p>
          <div className="mt-4 flex gap-6 text-sm font-medium">
            <span className="bg-white/20 px-3 py-1 rounded-full flex items-center gap-2">
              <Calendar size={16}/> {trip.totalDays} Days
            </span>
            <span className="bg-white/20 px-3 py-1 rounded-full flex items-center gap-2">
              <Info size={16}/> Total Est: {formatCurrency(trip.totalCost)}
            </span>
          </div>
        </div>
        <button 
          onClick={handlePrint}
          className="bg-white text-indigo-600 px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-indigo-50 transition-colors shadow-sm"
        >
          <Download size={16}/> Save Plan
        </button>
      </div>

      {/* Optimization Notes */}
      {trip.optimizationNotes.length > 0 && (
        <div className="bg-yellow-50 border-b border-yellow-100 p-4 px-8 flex items-start gap-3">
          <Lightbulb size={20} className="text-yellow-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-yellow-800">
            <p className="font-bold mb-1">Smart Optimization Tips:</p>
            <ul className="list-disc pl-4 space-y-1">
              {trip.optimizationNotes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Timeline */}
      <div className="p-8 bg-gray-50/50">
        <div className="space-y-8 relative before:absolute before:left-12 before:top-8 before:bottom-8 before:w-0.5 before:bg-gray-200">
          
          {trip.legs.map((leg, index) => (
            <div key={index} className="relative z-10 pl-24 group">
              {/* Icon Marker */}
              <div className={`absolute left-8 -translate-x-1/2 w-8 h-8 rounded-full border-4 border-white shadow-sm flex items-center justify-center ${
                leg.type === 'flight' ? 'bg-blue-500 text-white' :
                leg.type === 'transfer' ? 'bg-orange-400 text-white' :
                'bg-green-500 text-white'
              }`}>
                {leg.type === 'flight' && <Plane size={14} />}
                {leg.type === 'transfer' && <Car size={14} />}
                {leg.type === 'stay' && <MapPin size={14} />}
              </div>

              {/* Content Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow overflow-hidden">
                
                {/* Leg Header */}
                <div className="p-5 flex justify-between items-start relative">
                   {/* Destination Background Image for Stays */}
                   {leg.type === 'stay' && leg.destination?.images[0] && (
                     <div className="absolute inset-0 z-0 opacity-10">
                        <ImageWithFallback 
                          src={leg.destination.images[0].filename} 
                          alt="Background" 
                          className="w-full h-full object-cover"
                        />
                     </div>
                   )}

                  <div className="relative z-10">
                    <h3 className="font-bold text-gray-800 text-lg">{leg.description}</h3>
                    {leg.type === 'stay' && (
                      <p className="text-xs font-bold text-indigo-500 uppercase tracking-wider mt-1">
                        {leg.durationDays} Nights • {leg.destination?.subtitle}
                      </p>
                    )}
                  </div>
                  <div className="text-right relative z-10">
                    <span className="block font-bold text-gray-700">{leg.cost > 0 ? formatCurrency(leg.cost) : 'Included'}</span>
                    <span className="text-xs text-gray-400 capitalize">{leg.type}</span>
                  </div>
                </div>

                {/* Detail Content (Itinerary for stays) */}
                {leg.type === 'stay' && (
                  <div className="px-5 pb-5 space-y-6">
                    
                    {/* Daily Plan */}
                    {leg.details?.itinerary && (
                      <div className="space-y-4">
                        <h4 className="text-sm font-bold text-gray-600 flex items-center gap-2 uppercase tracking-wider border-b border-gray-100 pb-2">
                          <Calendar size={14} /> Daily Plan
                        </h4>
                        <div className="grid gap-4">
                          {leg.details.itinerary.map((day: any, i: number) => (
                            <div key={i} className="flex gap-4 text-sm group/day">
                              <div className="font-mono font-bold text-indigo-300 min-w-[45px] pt-1">Day {i + 1}</div>
                              <div className="flex-1 flex gap-4">
                                {day.image && (
                                  <div className="w-20 h-14 flex-shrink-0 rounded-lg overflow-hidden shadow-sm">
                                    <ImageWithFallback 
                                      src={day.image} 
                                      alt={day.title} 
                                      className="w-full h-full object-cover group-hover/day:scale-110 transition-transform"
                                    />
                                  </div>
                                )}
                                <div>
                                  <p className="font-bold text-gray-800">{day.title}</p>
                                  <p className="text-gray-600 text-xs leading-relaxed mt-1">{day.details}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Accommodation Recommendations */}
                    {leg.destination?.accommodationOptions && (
                      <div>
                        <h4 className="text-sm font-bold text-gray-600 flex items-center gap-2 uppercase tracking-wider border-b border-gray-100 pb-2 mb-3">
                          <BedDouble size={14} /> Where to Stay
                        </h4>
                        <div className="grid sm:grid-cols-2 gap-3">
                          {leg.destination.accommodationOptions.map((hotel: any, idx: number) => (
                            <div key={idx} className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                              <div className="flex justify-between items-start mb-1">
                                <span className="font-bold text-sm text-gray-800">{hotel.name}</span>
                                <span className="text-xs bg-white px-2 py-0.5 rounded shadow-sm font-medium text-gray-600">{hotel.rating}</span>
                              </div>
                              <p className="text-xs text-gray-500 mb-2 line-clamp-2">{hotel.description}</p>
                              <div className="flex justify-between items-center text-xs">
                                <span className="text-indigo-600 font-medium">{hotel.type}</span>
                                <span className="font-bold text-gray-700">~{formatCurrency(hotel.costPerNight)}/night</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Cost Breakdown Mini-Badge */}
                    <div className="pt-2 border-t border-gray-100 flex flex-wrap gap-2 text-xs">
                       <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded flex items-center gap-1">
                         <Hotel size={12}/> Stay Est: {formatCurrency(leg.details.dailyCost * leg.durationDays)}
                       </span>
                       <span className="bg-purple-50 text-purple-700 px-2 py-1 rounded flex items-center gap-1">
                         Visa: {formatCurrency(leg.details.visa)}
                       </span>
                    </div>
                  </div>
                )}

              </div>
            </div>
          ))}

        </div>
        
        {/* Footer */}
        <div className="text-center mt-12 text-gray-400 text-sm">
          <p>Prices are estimates based on Nov 2025 rates. Flight prices fluctuate dynamically.</p>
        </div>
      </div>
    </div>
  );
}
