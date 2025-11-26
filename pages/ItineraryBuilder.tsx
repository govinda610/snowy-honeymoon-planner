import React, { useState, useMemo } from 'react';
import { DESTINATIONS } from '../data';
import { PlannedItem } from '../types';
import { Plus, Trash2, Calendar, IndianRupee, ArrowRight, Plane, Hotel, Utensils, Car, FileText, Map, RotateCcw } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';
import ImageWithFallback from '../components/ImageWithFallback';
import { optimizeRoute, OptimizedTrip } from '../utils/routePlanner';
import OptimizedItinerary from '../components/OptimizedItinerary';

export default function ItineraryBuilder() {
  const [items, setItems] = useState<PlannedItem[]>([]);
  const [selectedDestId, setSelectedDestId] = useState<string>(DESTINATIONS[0].id);
  const [originCity, setOriginCity] = useState<string>('Jaipur');
  const [optimizedPlan, setOptimizedPlan] = useState<OptimizedTrip | null>(null);

  const addItem = () => {
    const newItem: PlannedItem = {
      id: Math.random().toString(36).substr(2, 9),
      destinationId: selectedDestId,
      days: 5,
      startDate: '2025-11-29',
    };
    setItems([...items, newItem]);
    setOptimizedPlan(null); // Reset plan if items change
  };

  const removeItem = (id: string) => {
    setItems(items.filter(i => i.id !== id));
    setOptimizedPlan(null);
  };

  const updateItem = (id: string, field: keyof PlannedItem, value: any) => {
    setItems(items.map(i => i.id === id ? { ...i, [field]: value } : i));
    setOptimizedPlan(null);
  };

  const handleGeneratePlan = () => {
    const plan = optimizeRoute(items, originCity);
    setOptimizedPlan(plan);
  };

  const handleReset = () => {
    setOptimizedPlan(null);
  };

  const costBreakdown = useMemo(() => {
    let flights = 0;
    let accommodation = 0;
    let food = 0;
    let transport = 0;
    let visa = 0;
    let sdf = 0;

    items.forEach(item => {
      const dest = DESTINATIONS.find(d => d.id === item.destinationId);
      if (dest && dest.costs.granular) {
        flights += dest.costs.granular.flightEstimate; // Assuming per leg cost
        accommodation += dest.costs.granular.dailyAccommodation * item.days;
        food += dest.costs.granular.dailyFood * 2 * item.days; // For 2 people
        transport += dest.costs.granular.dailyTransport * item.days;
        visa += dest.costs.granular.visa * 2; // For 2 people
        if (dest.costs.granular.dailySDF) {
          sdf += dest.costs.granular.dailySDF * 2 * item.days; // For 2 people
        }
      }
    });

    return {
      flights,
      accommodation,
      food,
      transport,
      visa,
      sdf,
      total: flights + accommodation + food + transport + visa + sdf
    };
  }, [items]);

  return (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <div className="mb-8 text-white flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold">Granular Trip Planner</h1>
          <p className="opacity-90">Customize your itinerary with precise cost estimates for Nov-Dec 2025.</p>
        </div>
        {optimizedPlan && (
          <button 
            onClick={handleReset}
            className="bg-white/20 backdrop-blur text-white px-4 py-2 rounded-lg hover:bg-white/30 transition flex items-center gap-2"
          >
            <RotateCcw size={16}/> Edit Selection
          </button>
        )}
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Left Column: Controls & Summary (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Add Destination Card */}
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-indigo-50">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Plus size={20} className="text-indigo-600"/> Add Destination
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Place</label>
                <div className="relative">
                  <select 
                    className="w-full p-3 pl-10 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none appearance-none bg-gray-50 hover:bg-white transition-colors cursor-pointer"
                    value={selectedDestId}
                    onChange={(e) => setSelectedDestId(e.target.value)}
                  >
                    {DESTINATIONS.map(d => (
                      <option key={d.id} value={d.id}>{d.name} ({d.flag})</option>
                    ))}
                  </select>
                  <div className="absolute left-3 top-3 text-lg pointer-events-none">
                    {DESTINATIONS.find(d => d.id === selectedDestId)?.flag}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Origin City</label>
                <select 
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50"
                  value={originCity}
                  onChange={(e) => setOriginCity(e.target.value)}
                >
                  <option value="Jaipur">Jaipur (JAI)</option>
                  <option value="Delhi">Delhi (DEL)</option>
                </select>
              </div>

              <button 
                onClick={addItem}
                className="w-full border-2 border-dashed border-indigo-200 text-indigo-600 py-3 px-4 rounded-xl font-bold hover:bg-indigo-50 transition-all flex items-center justify-center gap-2"
              >
                Add to List
              </button>

              <button 
                onClick={handleGeneratePlan}
                disabled={items.length === 0}
                className={`w-full py-4 px-4 rounded-xl font-bold shadow-lg transform transition-all flex items-center justify-center gap-2 ${
                  items.length === 0 
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:scale-[1.02]'
                }`}
              >
                <Map size={20} /> Plan Full Trip
              </button>
            </div>
          </div>

          {/* Cost Breakdown Card */}
          {!optimizedPlan && (
            <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-green-500 sticky top-24">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Estimated Cost Breakdown</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm text-gray-600">
                  <span className="flex items-center gap-2"><Plane size={14}/> Flights (Est)</span>
                  <span className="font-medium">{formatCurrency(costBreakdown.flights)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span className="flex items-center gap-2"><Hotel size={14}/> Accommodation</span>
                  <span className="font-medium">{formatCurrency(costBreakdown.accommodation)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span className="flex items-center gap-2"><Utensils size={14}/> Food (2 Pax)</span>
                  <span className="font-medium">{formatCurrency(costBreakdown.food)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span className="flex items-center gap-2"><Car size={14}/> Transport</span>
                  <span className="font-medium">{formatCurrency(costBreakdown.transport)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span className="flex items-center gap-2"><FileText size={14}/> Visa/SDF</span>
                  <span className="font-medium">{formatCurrency(costBreakdown.visa + costBreakdown.sdf)}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-bold text-gray-500">Grand Total</span>
                  <span className="text-3xl font-bold text-green-600 leading-none">
                    {formatCurrency(costBreakdown.total)}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-2 text-right">Excludes personal shopping & extra activities</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Itinerary List (8 cols) */}
        <div className="lg:col-span-8">
           {optimizedPlan ? (
             <OptimizedItinerary trip={optimizedPlan} />
           ) : (
             <div className="bg-white/95 backdrop-blur-xl p-6 md:p-8 rounded-3xl shadow-xl min-h-[600px] border border-white/20">
               <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                 <h2 className="text-2xl font-bold text-gray-800">Your Selection</h2>
                 <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                   {items.length} Stop{items.length !== 1 ? 's' : ''} • {items.reduce((acc, i) => acc + i.days, 0)} Days Total
                 </span>
               </div>
               
               {items.length === 0 ? (
                 <div className="flex flex-col items-center justify-center h-96 text-gray-400 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50">
                   <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                     <Calendar size={48} className="text-indigo-200"/>
                   </div>
                   <p className="font-medium text-gray-600">Your plan is empty</p>
                   <p className="text-sm">Add destinations to start building your trip.</p>
                 </div>
               ) : (
                 <div className="space-y-6">
                   {items.map((item, index) => {
                     const dest = DESTINATIONS.find(d => d.id === item.destinationId);
                     return (
                       <div key={item.id} className="relative z-10">
                          <div className="bg-white border border-gray-100 p-1 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-4 group">
                            <div className="sm:w-48 h-48 sm:h-auto rounded-xl overflow-hidden flex-shrink-0 relative bg-gray-200">
                              {dest && (
                                <ImageWithFallback
                                  src={dest.images[0]?.filename} 
                                  alt={dest.name}
                                  className="w-full h-full object-cover"
                                />
                              )}
                              <div className="absolute top-2 left-2 text-2xl drop-shadow-md">{dest?.flag}</div>
                            </div>
                            
                            <div className="flex-1 p-4 space-y-4">
                              <div className="flex justify-between items-start">
                                 <div>
                                   <h3 className="font-bold text-xl text-gray-800">{dest?.name}</h3>
                                   <p className="text-xs text-indigo-500 font-semibold uppercase tracking-wider">{dest?.subtitle}</p>
                                 </div>
                                 <button 
                                   onClick={() => removeItem(item.id)} 
                                   className="text-gray-300 hover:text-red-500 p-2 hover:bg-red-50 rounded-full transition-colors"
                                   title="Remove"
                                 >
                                   <Trash2 size={18} />
                                 </button>
                              </div>

                              {/* Days Input */}
                              <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-xl border border-gray-100 w-fit">
                                <label className="text-sm font-bold text-gray-500 uppercase">Duration</label>
                                <div className="flex items-center gap-2">
                                  <button 
                                    className="w-6 h-6 rounded-full bg-white border shadow-sm flex items-center justify-center hover:bg-indigo-50 text-indigo-600"
                                    onClick={() => updateItem(item.id, 'days', Math.max(1, item.days - 1))}
                                  >-</button>
                                  <span className="font-mono font-bold w-8 text-center">{item.days}</span>
                                  <span className="text-xs text-gray-400">Days</span>
                                  <button 
                                    className="w-6 h-6 rounded-full bg-white border shadow-sm flex items-center justify-center hover:bg-indigo-50 text-indigo-600"
                                    onClick={() => updateItem(item.id, 'days', item.days + 1)}
                                  >+</button>
                                </div>
                              </div>

                              {/* Vegetarian Info */}
                              <div className="flex items-start gap-2 text-sm text-gray-600 bg-green-50/50 p-3 rounded-lg border border-green-100">
                                <div className="p-1 bg-green-100 text-green-600 rounded-md mt-0.5">
                                  <Utensils size={14} />
                                </div>
                                <div>
                                  <span className="font-bold text-green-700">Veg Friendly: {dest?.foodInfo.availability} ({dest?.foodInfo.score}/5)</span>
                                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">{dest?.foodInfo.description}</p>
                                </div>
                              </div>
                              
                              {/* Suggested Activities */}
                              <div>
                                 <p className="text-xs font-bold text-gray-400 uppercase mb-2">Recommended Activities</p>
                                 <div className="flex flex-wrap gap-2">
                                   {dest?.activitiesPool?.slice(0, 3).map((act, idx) => (
                                     <span key={idx} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md border border-gray-200">
                                       {act.title} ({formatCurrency(act.cost)})
                                     </span>
                                   ))}
                                 </div>
                              </div>

                            </div>
                          </div>
                       </div>
                     );
                   })}
                 </div>
               )}
             </div>
           )}
        </div>
      </div>
    </div>
  );
}