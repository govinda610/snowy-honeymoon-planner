import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { DESTINATIONS } from '../data';
import ImageGallery from '../components/ImageGallery';
import { ArrowLeft, MapPin, DollarSign, Calendar, ShieldCheck, Plane } from 'lucide-react';

export default function DestinationDetail() {
  const { id } = useParams<{ id: string }>();
  const dest = DESTINATIONS.find(d => d.id === id);

  if (!dest) {
    return <div className="text-white text-center pt-32">Destination not found</div>;
  }

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <Link to="/" className="inline-flex items-center text-white mb-6 hover:underline opacity-90">
        <ArrowLeft size={16} className="mr-2" /> Back to Dashboard
      </Link>

      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gray-50 p-6 md:p-10 border-b border-gray-100">
          <div className="flex flex-col md:flex-row gap-6 md:items-start">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-2">
                <span className="text-6xl">{dest.flag}</span>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{dest.name}</h1>
                  <p className="text-xl text-indigo-600">{dest.subtitle}</p>
                </div>
              </div>
              <p className="mt-4 text-gray-600 leading-relaxed text-lg">
                {dest.description}
              </p>
            </div>
            {/* Gallery in the header area for wider screens, or below for mobile */}
            <div className="w-full md:w-1/2 lg:w-5/12">
              <ImageGallery images={dest.images} />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          
          {/* Highlights */}
          <div className="p-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin className="text-indigo-500" /> Highlights
            </h3>
            <ul className="space-y-3">
              {dest.highlights.map((h, i) => (
                <li key={i} className="flex gap-3 text-gray-600">
                  <span className="text-indigo-300">•</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Logistics */}
          <div className="p-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <ShieldCheck className="text-green-500" /> Logistics
            </h3>
            <div className="space-y-4">
               <div>
                <p className="text-xs uppercase text-gray-400 font-bold">Snow & Weather</p>
                <p className="font-medium text-gray-800">{dest.snowDescription}</p>
                <p className="text-sm text-gray-500">{dest.temperature}</p>
              </div>
              <div>
                <p className="text-xs uppercase text-gray-400 font-bold">Visa</p>
                <span className="inline-block px-2 py-1 rounded bg-blue-50 text-blue-700 text-xs font-bold mb-1">
                  {dest.visaStatus}
                </span>
                <p className="text-sm text-gray-600">{dest.visaDetails}</p>
              </div>
              <div>
                <p className="text-xs uppercase text-gray-400 font-bold">Safety</p>
                <p className="text-sm text-gray-600">{dest.safety}</p>
              </div>
            </div>
          </div>

           {/* Costs */}
           <div className="p-8 bg-gray-50/50">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <DollarSign className="text-yellow-500" /> Estimated Costs
            </h3>
            <p className="text-xs text-gray-400 mb-4">(For 2 people, approx 7-8 days)</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500 flex items-center gap-2"><Plane size={14}/> Flights</span>
                <span className="font-medium">{dest.costs.flights}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Accommodation</span>
                <span className="font-medium">{dest.costs.accommodation}</span>
              </div>
               <div className="flex justify-between">
                <span className="text-gray-500">Activities</span>
                <span className="font-medium">{dest.costs.activities}</span>
              </div>
               <div className="pt-3 mt-3 border-t border-gray-200 flex justify-between text-lg font-bold text-indigo-700">
                <span>Total</span>
                <span>{dest.costs.total}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Itinerary */}
        <div className="p-8 md:p-10 border-t border-gray-100">
           <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Calendar className="text-purple-500" /> Suggested Itinerary
            </h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {dest.itinerary.map((day, idx) => (
                <div key={idx} className="bg-gray-50 rounded-xl p-4 border border-gray-100 hover:border-indigo-200 transition-colors">
                  <span className="text-xs font-bold text-indigo-500 uppercase tracking-wide">{day.day}</span>
                  <h4 className="font-bold text-gray-800 mt-1 mb-2">{day.title}</h4>
                  <p className="text-sm text-gray-600 leading-snug">{day.details}</p>
                </div>
              ))}
            </div>
        </div>

      </div>
    </div>
  );
}