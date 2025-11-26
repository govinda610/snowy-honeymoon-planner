import React from 'react';
import { DESTINATIONS } from '../data';
import { Check, X, Minus, Utensils, Calendar } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';

export default function Comparison() {
  return (
    <div className="pt-24 pb-12 px-4 max-w-full overflow-x-auto">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col">
        <div className="p-8 bg-gray-50 border-b border-gray-200">
           <h1 className="text-3xl font-bold text-gray-800">Destination Comparison</h1>
           <p className="text-gray-500 mt-2">Side-by-side view for Nov 29 - Dec 6</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="p-4 bg-white sticky left-0 z-10 border-b border-r border-gray-200 w-64 min-w-[200px] shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">Feature</th>
                {DESTINATIONS.map(d => (
                  <th key={d.id} className="p-4 border-b border-gray-200 min-w-[200px] bg-gray-50/50">
                    <div className="flex flex-col items-center text-center">
                      <span className="text-3xl mb-2">{d.flag}</span>
                      <span className="font-bold text-gray-800">{d.name}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700">
              {/* Snow Probability */}
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold border-b border-r border-gray-100 sticky left-0 bg-white z-10 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">Snow Chance</td>
                {DESTINATIONS.map(d => (
                  <td key={d.id} className="p-4 border-b border-gray-100 text-center">
                     <span className={`px-3 py-1 rounded-full font-bold text-xs ${
                       d.snowProbability === 'High' ? 'bg-blue-100 text-blue-700' :
                       d.snowProbability === 'Medium' ? 'bg-blue-50 text-blue-600' :
                       'bg-gray-100 text-gray-500'
                     }`}>
                       {d.snowProbability}
                     </span>
                  </td>
                ))}
              </tr>

              {/* Temperature */}
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold border-b border-r border-gray-100 sticky left-0 bg-white z-10 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">Temperature</td>
                {DESTINATIONS.map(d => (
                  <td key={d.id} className="p-4 border-b border-gray-100 text-center font-mono">
                    {d.temperature}
                  </td>
                ))}
              </tr>

              {/* Daily Cost (Calculated) */}
              <tr className="hover:bg-gray-50 bg-indigo-50/30">
                <td className="p-4 font-semibold border-b border-r border-gray-100 sticky left-0 bg-white z-10 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-indigo-500"/> Est. Daily Cost
                  </div>
                  <span className="text-[10px] text-gray-400 font-normal">(Stay+Food+Trans)</span>
                </td>
                {DESTINATIONS.map(d => {
                  const dailyTotal = d.costs.granular ? (d.costs.granular.dailyAccommodation + (d.costs.granular.dailyFood * 2) + d.costs.granular.dailyTransport) : 0;
                  return (
                    <td key={d.id} className="p-4 border-b border-gray-100 text-center font-bold text-indigo-700">
                      {d.costs.granular ? formatCurrency(dailyTotal) : 'N/A'}
                    </td>
                  );
                })}
              </tr>

              {/* Flight Cost */}
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold border-b border-r border-gray-100 sticky left-0 bg-white z-10 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">Flight Cost (Est)</td>
                {DESTINATIONS.map(d => (
                  <td key={d.id} className="p-4 border-b border-gray-100 text-center text-gray-500">
                    {d.costs.granular ? formatCurrency(d.costs.granular.flightEstimate) : d.costs.flights}
                  </td>
                ))}
              </tr>

              {/* Vegetarian Info */}
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold border-b border-r border-gray-100 sticky left-0 bg-white z-10 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                   <div className="flex items-center gap-2">
                    <Utensils size={16} className="text-green-600"/> Veg Options
                  </div>
                </td>
                {DESTINATIONS.map(d => (
                  <td key={d.id} className="p-4 border-b border-gray-100 text-center">
                     <span className={`px-2 py-1 rounded-md font-bold text-xs border ${
                       d.foodInfo.score >= 4 ? 'bg-green-100 text-green-800 border-green-200' :
                       d.foodInfo.score === 3 ? 'bg-yellow-50 text-yellow-700 border-yellow-100' :
                       'bg-red-50 text-red-700 border-red-100'
                     }`}>
                       {d.foodInfo.availability} ({d.foodInfo.score}/5)
                     </span>
                  </td>
                ))}
              </tr>

              {/* Visa */}
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold border-b border-r border-gray-100 sticky left-0 bg-white z-10 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">Visa Policy</td>
                {DESTINATIONS.map(d => (
                  <td key={d.id} className="p-4 border-b border-gray-100 text-center">
                    {d.visaStatus === 'Visa Free' ? (
                       <span className="flex items-center justify-center gap-1 text-green-600 font-medium"><Check size={14}/> Easy</span>
                    ) : d.visaStatus.includes('None') ? (
                      <span className="flex items-center justify-center gap-1 text-green-600 font-medium"><Check size={14}/> No Permit</span>
                    ) : (
                      <span className="flex items-center justify-center gap-1 text-amber-600 font-medium"><Minus size={14}/> {d.visaStatus}</span>
                    )}
                  </td>
                ))}
              </tr>
              
              {/* Highlights (First 2) */}
              <tr className="hover:bg-gray-50">
                 <td className="p-4 font-semibold border-r border-gray-100 sticky left-0 bg-white z-10 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">Key Highlights</td>
                 {DESTINATIONS.map(d => (
                  <td key={d.id} className="p-4 border-gray-100 align-top">
                    <ul className="list-disc pl-4 text-xs space-y-1 text-gray-600">
                      <li>{d.highlights[0]}</li>
                      <li>{d.highlights[1]}</li>
                    </ul>
                  </td>
                ))}
              </tr>

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}