import { Destination, PlannedItem, Activity, DayItinerary } from '../types';
import { DESTINATIONS } from '../data';

// --- Types for the Planner ---

export interface TripLeg {
  type: 'flight' | 'transfer' | 'stay';
  from?: string;
  to?: string;
  destination?: Destination; // For stay legs
  description: string;
  cost: number;
  durationDays: number;
  details?: any;
}

export interface OptimizedTrip {
  legs: TripLeg[];
  totalCost: number;
  totalDays: number;
  summary: string;
  originCity: string;
  optimizationNotes: string[];
}

// --- Helper Functions ---

export function generateDynamicItinerary(destination: Destination, days: number): DayItinerary[] {
  if (days >= destination.itinerary.length) {
    return destination.itinerary;
  }
  const dynamicItin: DayItinerary[] = [];
  dynamicItin.push(destination.itinerary[0]); // Arrival

  if (days > 1) {
    const highlightDays = destination.itinerary.slice(1).filter(d => 
      destination.highlights.some(h => d.details.includes(h) || d.title.includes(h))
    );
    const needed = days - 1;
    dynamicItin.push(...highlightDays.slice(0, needed));
    if (dynamicItin.length < days) {
      const remaining = destination.itinerary.slice(1).filter(d => !dynamicItin.includes(d));
      dynamicItin.push(...remaining.slice(0, days - dynamicItin.length));
    }
  }
  return dynamicItin;
}

export function optimizeRoute(plannedItems: PlannedItem[], userOrigin: string = 'Jaipur'): OptimizedTrip {
  if (plannedItems.length === 0) return { legs: [], totalCost: 0, totalDays: 0, summary: "No destinations selected.", originCity: userOrigin, optimizationNotes: [] };

  const legs: TripLeg[] = [];
  let runningCost = 0;
  let runningDays = 0;
  const notes: string[] = [];

  // 1. Identify Primary Hub & Region
  const firstItemDest = DESTINATIONS.find(d => d.id === plannedItems[0].destinationId);
  const region = firstItemDest?.region || 'Northeast India';
  
  // Sort items geographically to minimize zigzag
  const regionItems = plannedItems.filter(i => {
    const d = DESTINATIONS.find(dest => dest.id === i.destinationId);
    return d?.region === region;
  });

  // Sort by locationIndex (West -> East)
  regionItems.sort((a, b) => {
    const destA = DESTINATIONS.find(d => d.id === a.destinationId)!;
    const destB = DESTINATIONS.find(d => d.id === b.destinationId)!;
    return destA.locationIndex - destB.locationIndex;
  });

  const dests = regionItems.map(i => DESTINATIONS.find(d => d.id === i.destinationId)!);
  const primaryHub = dests.find(d => d.isHub) || dests[0]; 

  // 2. Smart Origin Logic (Jaipur vs Delhi)
  let selectedOrigin = userOrigin;
  let originTransferCost = 0;
  const JAI_DEL_TRANSFER_COST = 3500; // Avg Flight/Cab/Train mix

  // Research based delta: Delhi is cheaper by ~X amount usually
  // Central Asia: DEL is ~5k cheaper
  // Northeast: DEL is ~1-2k cheaper
  // Nepal: DEL is ~3k cheaper
  let delhiSavings = 0;
  if (region === 'Central Asia') delhiSavings = 5000;
  else if (region === 'Himalayas') delhiSavings = 3000;
  else delhiSavings = 1500;

  // Decision: If (DEL Savings > JAI->DEL Cost), switch to Delhi.
  // Actually, user wants least time too. JAI direct is rare. JAI usually connects via DEL.
  // If user selects Jaipur, we assume they pay the premium.
  // If user selects Auto/Smart, we decide.
  // Let's stick to userOrigin but add a note if DEL is much better.
  
  if (userOrigin === 'Jaipur' && delhiSavings > 4000) {
     notes.push(`Tip: Flying from Delhi could save ~₹${delhiSavings * 2} (couple) on tickets.`);
  }

  // 3. Build Route
  // Leg 1: Origin -> First Destination (or Hub if it's close)
  // Optimization: Start at the *first* geographical point (e.g. Bagdogra/Sikkim) instead of Hub (Guwahati) if applicable?
  // Northeast specific: Fly to Bagdogra (West) -> Travel East -> Fly out of Guwahati (East) OR Dimapur.
  // "Open Jaw" tickets are often same price.
  
  const startDest = dests[0];
  const endDest = dests[dests.length - 1];

  // Flight In
  const flightInCost = startDest.costs.granular.flightEstimate / 2; // Half of round trip
  // Add premium if Jaipur
  const originPremium = selectedOrigin === 'Jaipur' ? 2500 : 0;
  
  legs.push({
    type: 'flight',
    from: selectedOrigin,
    to: startDest.name,
    description: `Flight to ${startDest.name} (${startDest.region} Entry)`,
    cost: flightInCost + originPremium,
    durationDays: 0
  });
  runningCost += (flightInCost + originPremium);

  // Loop through destinations
  for (let i = 0; i < dests.length; i++) {
    const current = dests[i];
    const plan = regionItems.find(item => item.destinationId === current.id)!;

    // Stay
    addStayLeg(current, plan.days, legs);
    runningCost += calculateStayCost(current, plan.days);
    runningDays += plan.days;

    // Transfer to next (if exists)
    if (i < dests.length - 1) {
      const next = dests[i + 1];
      const transfer = calculateInterCityTransfer(current, next);
      legs.push(transfer);
      runningCost += transfer.cost;
    }
  }

  // Flight Out (from last dest)
  // Note: Many small airports (Shillong/Kohima) don't have direct flights to DEL/JAI.
  // Usually need to transfer back to Hub.
  let returnFrom = endDest.name;
  let returnTransferCost = 0;

  if (!endDest.isHub && endDest.id !== 'sikkim' && endDest.id !== 'tripura') {
     // likely need to drive back to Guwahati (Hub)
     // Exception: Bagdogra is a hub for Sikkim.
     // If ending in Shillong -> drive to Guwahati.
     // If ending in Kohima -> drive to Dimapur (has flights) or Guwahati.
     if (endDest.id === 'meghalaya') {
        legs.push({ type: 'transfer', from: 'Shillong', to: 'Guwahati Airport', description: 'Transfer to Hub', cost: 2500, durationDays: 0 });
        returnFrom = 'Guwahati';
        returnTransferCost = 2500;
     }
  }

  const flightOutCost = endDest.isHub ? (endDest.costs.granular.flightEstimate / 2) : (primaryHub.costs.granular.flightEstimate / 2);
  
  legs.push({
    type: 'flight',
    from: returnFrom,
    to: selectedOrigin,
    description: `Return Flight to ${selectedOrigin}`,
    cost: flightOutCost + originPremium,
    durationDays: 0
  });
  runningCost += (flightOutCost + originPremium + returnTransferCost);

  return {
    legs,
    totalCost: runningCost,
    totalDays: runningDays,
    summary: `Optimized linear route across ${region}.`,
    originCity: selectedOrigin,
    optimizationNotes: notes
  };
}

function calculateInterCityTransfer(from: Destination, to: Destination): TripLeg {
  // Logic for specific pairs based on research
  let cost = 3000;
  let mode = 'Private Transfer';

  // Sikkim -> Assam (Bagdogra -> Guwahati)
  if (from.id === 'sikkim' && to.id === 'assam') {
    cost = 4000; // Flight or Long Train + Cab
    mode = 'Flight (IXB->GAU) or Train';
  }
  // Assam -> Meghalaya (Guwahati -> Shillong)
  else if (from.id === 'assam' && to.id === 'meghalaya') {
    cost = 2500; // Cab
    mode = 'Scenic Drive (3hrs)';
  }
  // Meghalaya -> Nagaland (Shillong -> Kohima)
  else if (from.id === 'meghalaya' && to.id === 'nagaland') {
    cost = 6000; // Long drive or back to GAU -> flight
    mode = 'Long Drive or Flight via Dimapur';
  }
  // Central Asia
  else if (from.id === 'kazakhstan' && to.id === 'kyrgyzstan') {
    cost = 1500; // Shared taxi/bus is cheap
    mode = 'Bus/Shared Taxi (Almaty->Bishkek)';
  }

  return {
    type: 'transfer',
    from: from.name,
    to: to.name,
    description: `${mode} to ${to.name}`,
    cost: cost,
    durationDays: 0
  };
}

function addStayLeg(dest: Destination, days: number, legs: TripLeg[]) {
  const dailyCost = dest.costs.granular.dailyAccommodation + 
                    (dest.costs.granular.dailyFood * 2) + 
                    dest.costs.granular.dailyTransport + 
                    (dest.costs.granular.dailySDF ? dest.costs.granular.dailySDF * 2 : 0);
  
  const totalStayCost = (dailyCost * days) + (dest.costs.granular.visa * 2);

  legs.push({
    type: 'stay',
    destination: dest,
    description: `Stay in ${dest.name}`,
    cost: totalStayCost,
    durationDays: days,
    details: {
      itinerary: generateDynamicItinerary(dest, days),
      dailyCost: dailyCost,
      visa: dest.costs.granular.visa * 2
    }
  });
}

function calculateStayCost(dest: Destination, days: number): number {
   const dailyCost = dest.costs.granular.dailyAccommodation + 
                    (dest.costs.granular.dailyFood * 2) + 
                    dest.costs.granular.dailyTransport + 
                    (dest.costs.granular.dailySDF ? dest.costs.granular.dailySDF * 2 : 0);
   return (dailyCost * days) + (dest.costs.granular.visa * 2);
}
