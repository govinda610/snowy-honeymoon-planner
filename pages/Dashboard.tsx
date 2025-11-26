import React from 'react';
import { Link } from 'react-router-dom';
import { DESTINATIONS } from '../data';
import { Snowflake, Thermometer, Wallet, ArrowRight } from 'lucide-react';
import ImageWithFallback from '../components/ImageWithFallback';

export default function Dashboard() {
  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16 text-white animate-fade-in-down">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-shadow-lg tracking-tight">
          Snowy Honeymoon
        </h1>
        <div className="inline-block bg-white/20 backdrop-blur-md px-6 py-2 rounded-full border border-white/30 mb-6">
          <p className="text-xl font-medium">Nov 29 — Dec 6, 2024</p>
        </div>
        <p className="max-w-2xl mx-auto text-blue-50 text-lg font-light leading-relaxed">
          Your curated guide to the most romantic, adventure-filled, and visa-friendly winter destinations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {DESTINATIONS.map((dest) => (
          <Link 
            key={dest.id} 
            to={`/destination/${dest.id}`}
            className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 ease-out flex flex-col"
          >
            <div className="h-64 overflow-hidden relative bg-gray-200">
               {/* Cover Image */}
               <ImageWithFallback 
                src={dest.images[0]?.filename}
                alt={dest.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
              
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-gray-800 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                {dest.costs.total.split(' - ')[0]}
              </div>

              <div className="absolute bottom-4 left-5 text-white">
                 <div className="text-4xl mb-2 drop-shadow-md transform group-hover:scale-110 transition-transform origin-left duration-300">{dest.flag}</div>
                 <h2 className="text-3xl font-bold leading-tight drop-shadow-md">{dest.name}</h2>
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <p className="text-indigo-600 font-medium mb-6">{dest.subtitle}</p>
              
              <div className="space-y-3 text-sm text-gray-600 mb-6 flex-1">
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-full ${dest.snowProbability === 'High' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'}`}>
                    <Snowflake size={16} />
                  </div>
                  <span>Snow Chance: <strong>{dest.snowProbability}</strong></span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded-full bg-red-50 text-red-500">
                    <Thermometer size={16} />
                  </div>
                  <span>{dest.temperature}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded-full bg-green-50 text-green-600">
                    <Wallet size={16} />
                  </div>
                  <span>{dest.costs.total}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex justify-between items-center mt-auto">
                <span className={`text-xs px-2.5 py-1 rounded-md font-bold uppercase tracking-wider ${
                  dest.visaStatus.includes('Free') || dest.visaStatus.includes('None')
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-amber-100 text-amber-800'
                }`}>
                  {dest.visaStatus}
                </span>
                <span className="text-indigo-600 group-hover:text-indigo-800 transition-colors flex items-center gap-1 text-sm font-semibold">
                  Explore <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}