import { Destination } from './types';

export const DESTINATIONS: Destination[] = [
  {
    id: 'kazakhstan',
    name: 'Kazakhstan',
    flag: '🇰🇿',
    region: 'Central Asia',
    isHub: true,
    locationIndex: 1,
    subtitle: 'Almaty & Beyond',
    snowProbability: 'High',
    snowDescription: 'Excellent - Heavy Snow. December sees the highest snowfall.',
    temperature: '-7°C to 2°C',
    visaStatus: 'Visa Free',
    visaDetails: '14 Days Visa-Free for Indians. No advance application needed.',
    description: 'The Land of Adventure and Snow. Perfect for a winter wonderland experience with modern amenities in Almaty and rugged nature nearby.',
    highlights: [
      'Charyn Canyon - Kazakhstan\'s Grand Canyon',
      'Kolsai Lakes - Crystal clear turquoise waters',
      'Shymbulak Ski Resort',
      'Big Almaty Lake'
    ],
    itinerary: [
      { day: "Day 1", title: "Arrival & Arbat Street", details: "Arrive in Almaty. Evening romantic stroll along Arbat Street (Zhibek Zholy), enjoying street art, musicians, and a cozy dinner at a local cafe.", image: "kaz_shymbulak.jpg" },
      { day: "Day 2", title: "City Classics & Kok Tobe", details: "Visit Panfilov Park and the wooden Zenkov Cathedral. Explore the Green Bazaar. Late afternoon cable car ride to Kok Tobe Hill for sunset views over the city and mountains.", image: "kaz_big_almaty.jpg" },
      { day: "Day 3", title: "Medeu & Shymbulak", details: "Head to Medeu, the world's highest skating rink. Take the gondola up to Shymbulak Ski Resort for snow activities and alpine dining.", image: "kaz_shymbulak.jpg" },
      { day: "Day 4", title: "Big Almaty Lake", details: "Day trip to the mesmerizing Big Almaty Lake (fairly frozen in winter). Hike around the turquoise waters surrounded by snowy peaks.", image: "kaz_big_almaty.jpg" },
      { day: "Day 5", title: "Charyn Canyon", details: "Full day excursion to Charyn Canyon, the 'Grand Canyon of Central Asia'. Hike through the Valley of Castles and marvel at the red rock formations.", image: "kaz_kolsai.jpg" },
      { day: "Day 6", title: "Relaxation & Departure", details: "Morning spa session at Arasan Baths. Shopping at Esentai Mall or local boutiques before departure." }
    ],
    accommodationOptions: [
      { name: "D'Rami", type: "Boutique", rating: "4.5/5", costPerNight: 4000, description: "Charming boutique hotel in the city center with stylish rooms." },
      { name: "Park Hotel Almaty", type: "Hotel", rating: "4.4/5", costPerNight: 6000, description: "Modern glass-facade hotel offering mountain views and excellent breakfast." }
    ],
    activitiesPool: [
      { title: "Shymbulak Skiing", cost: 5000, description: "Ski pass and equipment rental" },
      { title: "Kok-Tobe Cable Car", cost: 1000, description: "Panoramic city views" },
      { title: "Charyn Canyon Tour", cost: 4000, description: "Guided day trip" },
      { title: "Medeu Skating", cost: 1500, description: "World's highest skating rink" }
    ],
    costs: {
      flights: "₹20,000 - 25,000",
      accommodation: "₹35,000 - 50,000",
      transport: "₹20,000 - 25,000",
      food: "₹18,000 - 25,000",
      activities: "₹8,000 - 12,000",
      total: "₹1,40,000 - 1,80,000",
      minTotal: 140000,
      maxTotal: 180000,
      granular: {
        flightEstimate: 25000,
        visa: 0,
        dailyFood: 1500,
        dailyTransport: 1500,
        dailyAccommodation: 5000
      }
    },
    foodInfo: {
      score: 3,
      availability: "Medium",
      description: "Growing veg scene in Almaty (Govinda's, GreenHouse). Traditional food is meat-heavy, but Indian restaurants are available."
    },
    safety: "Generally safe. Almaty is modern. Avoid isolated areas at night.",
    images: [
      { title: "Shymbulak ski resort", source_page: "", filename: "kaz_shymbulak.jpg" },
      { title: "Kolsai lake", source_page: "", filename: "kaz_kolsai.jpg" },
      { title: "Big Almaty Lake", source_page: "", filename: "kaz_big_almaty.jpg" }
    ]
  },
  {
    id: 'kyrgyzstan',
    name: 'Kyrgyzstan',
    flag: '🇰🇬',
    region: 'Central Asia',
    isHub: false,
    locationIndex: 2,
    subtitle: 'Bishkek & Issyk-Kul',
    snowProbability: 'Medium',
    snowDescription: 'Very Good - Moderate Snow. Start of winter season.',
    temperature: '-2°C to 8°C',
    visaStatus: 'E-Visa',
    visaDetails: 'E-Visa Required. Apply online (~$50). 3-5 days processing.',
    description: 'The Switzerland of Central Asia. Focus on pristine nature, nomadic culture, and endless mountain vistas.',
    highlights: [
      'Issyk-Kul Lake - Never freezing alpine lake',
      'Song-Kul Lake with yurt stays',
      'Ala Archa National Park',
      'Karakol for winter adventures'
    ],
    itinerary: [
      { day: "Day 1", title: "Bishkek City Tour", details: "Explore Ala-Too Square, Osh Bazaar for local spices, and Oak Park. Dinner at a traditional yurt-themed restaurant.", image: "kg_alaarcha2.jpg" },
      { day: "Day 2", title: "Ala Archa National Park", details: "Day trip to the alpine Ala Archa National Park. Hike to the waterfall or just enjoy a picnic by the river surrounded by snow-capped peaks.", image: "kg_alaarcha.jpg" },
      { day: "Day 3", title: "Burana Tower & Issyk-Kul", details: "Drive to Cholpon-Ata via the ancient Burana Tower. Arrive at Issyk-Kul Lake, the 'Pearl of Central Asia'.", image: "kg_issykul.jpg" },
      { day: "Day 4", title: "Cholpon-Ata & Petroglyphs", details: "Visit the open-air Petroglyph Museum and Rukh Ordo Cultural Center. Relax by the lakeside beach.", image: "kg_issykul.jpg" },
      { day: "Day 5", title: "South Shore Canyons", details: "Drive to the South Shore. Visit Fairy Tale Canyon (Skazka) with its red rock formations and Jeti-Oguz red bull rocks.", image: "kg_alaarcha.jpg" },
      { day: "Day 6", title: "Return to Bishkek", details: "Drive back to Bishkek. Last minute souvenir shopping for felt rugs and honey." }
    ],
    accommodationOptions: [
      { name: "Garden Hotel", type: "Hotel", rating: "4.3/5", costPerNight: 4500, description: "Central location with modern amenities and a lovely garden." },
      { name: "Sara Boutique Hotel", type: "Boutique", rating: "4.6/5", costPerNight: 3500, description: "Cozy, artistically decorated rooms with a homely vibe." }
    ],
    activitiesPool: [
      { title: "Ala Archa Entry", cost: 500, description: "National park entry fee" },
      { title: "Burana Tower", cost: 300, description: "Historical site entry" },
      { title: "Issyk-Kul Boat Ride", cost: 2000, description: "Lake cruise" },
      { title: "Yurt Stay Experience", cost: 3000, description: "Traditional nomadic stay" }
    ],
    costs: {
      flights: "₹22,000 - 28,000",
      accommodation: "₹30,000 - 45,000",
      transport: "₹18,000 - 22,000",
      food: "₹15,000 - 20,000",
      activities: "₹7,000 - 10,000",
      visa: "₹4,000",
      total: "₹1,20,000 - 1,60,000",
      minTotal: 120000,
      maxTotal: 160000,
      granular: {
        flightEstimate: 35000,
        visa: 4500,
        dailyFood: 1200,
        dailyTransport: 1000,
        dailyAccommodation: 4000
      }
    },
    foodInfo: {
      score: 3,
      availability: "Medium",
      description: "Meat-centric (Mutton/Horse). Bishkek has Indian/Turkish options. Vegetarian Manti (pumpkin) is a local savior."
    },
    safety: "Safe and welcoming. Use registered taxis.",
    images: [
      { title: "Ala-Archa snow", source_page: "", filename: "kg_alaarcha.jpg" },
      { title: "Issyk-Kul", source_page: "", filename: "kg_issykul.jpg" },
      { title: "Ala Archa park landscape", source_page: "", filename: "kg_alaarcha2.jpg" }
    ]
  },
  {
    id: 'nepal',
    name: 'Nepal',
    flag: '🇳🇵',
    region: 'Himalayas',
    isHub: true,
    locationIndex: 3,
    subtitle: 'Kathmandu & Pokhara',
    snowProbability: 'Low',
    snowDescription: 'Good at Heights - Clear Views. Minimal snow in cities, perfect visibility.',
    temperature: '4°C to 20°C',
    visaStatus: 'Visa Free',
    visaDetails: 'Not Required for Indians. Carry Voter ID or Passport.',
    description: 'Land of Himalayas and Spirituality. A budget-friendly option with world-class mountain views and rich culture.',
    highlights: [
      'Pokhara - Lakeside paradise',
      'Nagarkot - Sunrise over Himalayas',
      'Chitwan National Park',
      'Patan & Bhaktapur heritage sites'
    ],
    itinerary: [
      { day: "Day 1", title: "Kathmandu Arrival & Garden of Dreams", details: "Arrive in KTM. Evening stroll at the neo-classical Garden of Dreams. Dinner in Thamel.", image: "np_kathmandu.jpg" },
      { day: "Day 2", title: "Patan & Swayambhunath", details: "Explore the ancient Patan Durbar Square. Visit the 'Monkey Temple' (Swayambhunath) at sunset for valley views.", image: "np_kathmandu.jpg" },
      { day: "Day 3", title: "Fly to Pokhara", details: "Scenic flight to Pokhara. Relax by Phewa Lake. Evening boat ride to Tal Barahi temple.", image: "np_pokhara.jpg" },
      { day: "Day 4", title: "Sarangkot Sunrise", details: "Early morning drive to Sarangkot for a magical sunrise over the Annapurna range. Visit Devi's Fall and Gupteshwor Cave later.", image: "np_pokhara.jpg" },
      { day: "Day 5", title: "World Peace Pagoda", details: "Hike up to the World Peace Pagoda for panoramic views of the lake and mountains. Relaxing afternoon at a lakeside cafe.", image: "np_pokhara.jpg" },
      { day: "Day 6", title: "Nagarkot Sunset", details: "Fly back to Kathmandu and drive to Nagarkot. Watch the sunset over the Himalayas from your hotel terrace.", image: "np_nagarkot.jpg" }
    ],
    accommodationOptions: [
      { name: "The Inn Patan", type: "Boutique", rating: "4.7/5", costPerNight: 5500, description: "Traditional Newari heritage brick house restored into a boutique hotel." },
      { name: "Temple Tree Resort & Spa", type: "Resort", rating: "4.6/5", costPerNight: 7000, description: "Pokhara luxury with a pool and spa near the lake." }
    ],
    activitiesPool: [
      { title: "Mountain Flight", cost: 8000, description: "Everest scenic flight" },
      { title: "Boating Phewa Lake", cost: 500, description: "Relaxing boat ride" },
      { title: "Paragliding Pokhara", cost: 6000, description: "Adventure sport" },
      { title: "Heritage Site Entry", cost: 1000, description: "Durbar squares pass" }
    ],
    costs: {
      flights: "₹8,000 - 15,000",
      accommodation: "₹20,000 - 30,000",
      transport: "₹12,000 - 15,000",
      food: "₹10,000 - 15,000",
      activities: "₹8,000 - 12,000",
      total: "₹60,000 - 90,000",
      minTotal: 60000,
      maxTotal: 90000,
      granular: {
        flightEstimate: 15000,
        visa: 0,
        dailyFood: 1000,
        dailyTransport: 2000,
        dailyAccommodation: 3000
      }
    },
    foodInfo: {
      score: 5,
      availability: "High",
      description: "Dal Bhat is staple and veg. Huge variety of vegetarian food everywhere due to Hindu/Buddhist culture."
    },
    safety: "Very safe. Culturally similar to India.",
    images: [
      { title: "Nagarkot sunrise", source_page: "", filename: "np_nagarkot.jpg" },
      { title: "Pokhara Phewa lake", source_page: "", filename: "np_pokhara.jpg" },
      { title: "Kathmandu heritage", source_page: "", filename: "np_kathmandu.jpg" }
    ]
  },
  {
    id: 'bhutan',
    name: 'Bhutan',
    flag: '🇧🇹',
    region: 'Himalayas',
    isHub: false,
    locationIndex: 4,
    subtitle: 'Thimphu, Paro & Punakha',
    snowProbability: 'Medium',
    snowDescription: 'Good - High Passes Only. Cool and crisp.',
    temperature: '0°C to 12°C',
    visaStatus: 'Permit Required',
    visaDetails: 'Permit Required + SDF Fee (1200 INR/day per person).',
    description: 'Land of the Thunder Dragon. High-end, peaceful, and deeply spiritual. Carbon negative country.',
    highlights: [
      'Tiger\'s Nest Monastery (Taktsang)',
      'Punakha Dzong - Most beautiful fortress',
      'Dochula Pass - 108 stupas',
      'Bumthang Valley'
    ],
    itinerary: [
      { day: "Day 1", title: "Paro to Thimphu", details: "Arrival in Paro. Drive to Thimphu. Visit Tashichho Dzong and the giant Buddha Dordenma statue.", image: "bt_dochula.jpg" },
      { day: "Day 2", title: "Thimphu Culture", details: "Folk Heritage Museum, Post Office for personalized stamps, and Motithang Takin Preserve. Stroll Norzin Lam.", image: "bt_dochula.jpg" },
      { day: "Day 3", title: "Punakha via Dochula", details: "Drive to Punakha via the scenic Dochula Pass (108 Chortens). Visit Chimi Lhakhang (Fertility Temple) through rice fields.", image: "bt_dochula.jpg" },
      { day: "Day 4", title: "Punakha Dzong", details: "Explore the majestic Punakha Dzong at the river confluence. Walk the Suspension Bridge. Drive back to Paro.", image: "bt_taktsang2.jpg" },
      { day: "Day 5", title: "Tiger's Nest Hike", details: "The highlight: Hike to Paro Taktsang (Tiger's Nest) monastery perched on a cliff. Hot stone bath in the evening.", image: "bt_tigersnest.jpg" },
      { day: "Day 6", title: "Departure", details: "Visit the National Museum (Ta Dzong) if time permits before flight out." }
    ],
    accommodationOptions: [
      { name: "Hotel Osel", type: "Hotel", rating: "4.5/5", costPerNight: 5000, description: "Modern hotel in Thimphu with valley views." },
      { name: "Tashi Namgay Resort", type: "Resort", rating: "4.4/5", costPerNight: 6500, description: "Riverside resort in Paro offering traditional hot stone baths." }
    ],
    activitiesPool: [
      { title: "Tiger's Nest Hike", cost: 1000, description: "Entry and guide" },
      { title: "Hot Stone Bath", cost: 2500, description: "Traditional healing bath" },
      { title: "Rafting Punakha", cost: 3000, description: "River rafting" },
      { title: "Museum Entries", cost: 500, description: "Various museums" }
    ],
    costs: {
      flights: "₹12,000 - 18,000",
      accommodation: "₹40,000 - 60,000",
      transport: "₹20,000 - 25,000",
      food: "₹15,000 - 20,000",
      activities: "₹15,000 - 20,000 (SDF)",
      total: "₹1,20,000 - 1,50,000",
      minTotal: 120000,
      maxTotal: 150000,
      granular: {
        flightEstimate: 40000,
        visa: 0,
        dailyFood: 1500,
        dailyTransport: 3000,
        dailyAccommodation: 6000,
        dailySDF: 1200
      }
    },
    foodInfo: {
      score: 5,
      availability: "High",
      description: "Ema Datshi (Chilli Cheese) is the national dish. Very vegetarian friendly."
    },
    safety: "Extremely safe. Organized tourism.",
    images: [
      { title: "Tiger's Nest", source_page: "", filename: "bt_tigersnest.jpg" },
      { title: "Taktsang view", source_page: "", filename: "bt_taktsang2.jpg" },
      { title: "Dochula Pass", source_page: "", filename: "bt_dochula.jpg" }
    ]
  },
  {
    id: 'sikkim',
    name: 'Sikkim',
    flag: '🇮🇳',
    region: 'Northeast India',
    isHub: true,
    locationIndex: 5,
    subtitle: 'Gangtok, Lachen & Lachung',
    snowProbability: 'High',
    snowDescription: 'Excellent - Heavy Snowfall in North Sikkim.',
    temperature: '-4°C to 10°C',
    visaStatus: 'Permit Required',
    visaDetails: 'Permit Required for North Sikkim/Nathula (Easy to get via agent).',
    description: "India's own winter wonderland. High altitude lakes, snow-covered valleys, and organic living.",
    highlights: [
      'Yumthang Valley - Valley of Flowers',
      'Zero Point - Guaranteed snow',
      'Tsomgo Lake - Frozen glacial lake',
      'Nathula Pass'
    ],
    itinerary: [
      { day: "Day 1", title: "Gangtok Arrival", details: "Arrive at Bagdogra/Pakyong. Drive to Gangtok. Evening stroll on MG Marg.", image: "sk_yumthang.jpg" },
      { day: "Day 2", title: "Tsomgo Lake & Nathula", details: "Day trip to the frozen Tsomgo Lake and Baba Mandir. Visit Nathula Pass (border) if permit allows.", image: "sk_gurudongmar.jpg" },
      { day: "Day 3", title: "To Lachen", details: "Scenic drive to Lachen. Stop at Seven Sisters Waterfall. Overnight in Lachen.", image: "sk_lachung.jpg" },
      { day: "Day 4", title: "Gurudongmar Lake", details: "Early morning drive to the sacred Gurudongmar Lake (17,800ft). Drive to Lachung in the afternoon.", image: "sk_gurudongmar.jpg" },
      { day: "Day 5", title: "Yumthang Valley", details: "Visit Yumthang Valley (Valley of Flowers) and Zero Point for snow. Drive back to Gangtok.", image: "sk_yumthang.jpg" },
      { day: "Day 6", title: "Departure", details: "Drive back to Bagdogra/NJP for departure." }
    ],
    accommodationOptions: [
      { name: "Netuk House", type: "Homestay", rating: "4.6/5", costPerNight: 4000, description: "Heritage hotel with excellent views and traditional hospitality." },
      { name: "The Elk's Resort", type: "Resort", rating: "4.4/5", costPerNight: 5000, description: "Mid-range resort with spacious rooms and mountain views." }
    ],
    activitiesPool: [
      { title: "Nathula Pass Permit", cost: 1000, description: "Border pass per person" },
      { title: "Zero Point Cab", cost: 3000, description: "Extra cab charge for zero point" },
      { title: "Cable Car Gangtok", cost: 200, description: "Ropeway ride" },
      { title: "Paragliding Gangtok", cost: 3500, description: "Short flight" }
    ],
    costs: {
      flights: "₹5,000 - 8,000",
      accommodation: "₹15,000 - 25,000",
      transport: "₹15,000 - 25,000",
      food: "₹8,000 - 12,000",
      activities: "₹5,000 - 8,000",
      total: "₹45,000 - 70,000",
      minTotal: 45000,
      maxTotal: 70000,
      granular: {
        flightEstimate: 10000,
        visa: 0,
        dailyFood: 1000,
        dailyTransport: 4500,
        dailyAccommodation: 4000
      }
    },
    foodInfo: {
      score: 4,
      availability: "High",
      description: "Organic state. Veg momos, thukpa, and Indian cuisine widely available."
    },
    safety: "Safe. Roads can be rough in North Sikkim.",
    images: [
      { title: "Yumthang valley", source_page: "", filename: "sk_yumthang.jpg" },
      { title: "Lachung snow road", source_page: "", filename: "sk_lachung.jpg" },
      { title: "Gurudongmar lake", source_page: "", filename: "sk_gurudongmar.jpg" }
    ]
  },
  {
    id: 'arunachal',
    name: 'Arunachal Pradesh',
    flag: '🇮🇳',
    region: 'Northeast India',
    isHub: false,
    locationIndex: 6,
    subtitle: 'Tawang & Bomdila',
    snowProbability: 'Medium',
    snowDescription: 'Very Good - Early Snow Season at Sela Pass.',
    temperature: '-2°C to 5°C',
    visaStatus: 'Permit Required',
    visaDetails: 'ILP Required (Online).',
    description: 'The Land of Dawn-Lit Mountains. Exotic, unexplored, and deeply Buddhist.',
    highlights: [
      'Tawang Monastery - Largest in India',
      'Sela Pass - Snow-covered all year',
      'Madhuri Lake (Sangetsar Lake)',
      'Bumla Pass'
    ],
    itinerary: [
      { day: "Day 1", title: "Guwahati to Bomdila", details: "Long drive to Bomdila through the scenic hills. Overnight in Bomdila.", image: "ar_sela.jpg" },
      { day: "Day 2", title: "Sela Pass to Tawang", details: "Drive to Tawang via the majestic Sela Pass and Sela Lake. Visit Jaswant Garh War Memorial.", image: "ar_sela.jpg" },
      { day: "Day 3", title: "Tawang Monastery", details: "Explore the 400-year-old Tawang Monastery and the War Memorial. Evening light and sound show.", image: "ar_tawang.jpg" },
      { day: "Day 4", title: "Bumla Pass & Madhuri Lake", details: "Drive to the Indo-China border at Bumla Pass. Visit the serene Sangetsar (Madhuri) Lake.", image: "ar_madhuri.jpg" },
      { day: "Day 5", title: "Tawang to Dirang", details: "Drive back to Dirang. Visit the Dirang Dzong and hot water springs.", image: "ar_sela.jpg" },
      { day: "Day 6", title: "Return to Guwahati", details: "Drive back to Guwahati for departure." }
    ],
    accommodationOptions: [
      { name: "Hotel Tashi Ga Tsel", type: "Hotel", rating: "4.0/5", costPerNight: 3500, description: "Comfortable stay with good views of the monastery." },
      { name: "Hotel Mon Valley", type: "Hotel", rating: "4.2/5", costPerNight: 3000, description: "Nice mid-range hotel with decent amenities." }
    ],
    activitiesPool: [
      { title: "Bumla Pass Permit", cost: 500, description: "Border permit" },
      { title: "Local Cab Tawang", cost: 4000, description: "Day hire for difficult roads" },
      { title: "Monastery Donation", cost: 100, description: "Voluntary" }
    ],
    costs: {
      flights: "₹6,000 - 10,000",
      accommodation: "₹15,000 - 25,000",
      transport: "₹20,000 - 30,000",
      food: "₹8,000 - 12,000",
      activities: "₹5,000",
      total: "₹50,000 - 80,000",
      minTotal: 50000,
      maxTotal: 80000,
      granular: {
        flightEstimate: 12000,
        visa: 0,
        dailyFood: 1000,
        dailyTransport: 5000,
        dailyAccommodation: 3500
      }
    },
    foodInfo: {
      score: 3,
      availability: "Medium",
      description: "Buddhist influence means veg is available (Thukpa, Momos), but choices can be limited in remote areas."
    },
    safety: "Safe but requires long travel hours.",
    images: [
      { title: "Sela Pass", source_page: "", filename: "ar_sela.jpg" },
      { title: "Tawang monastery", source_page: "", filename: "ar_tawang.jpg" },
      { title: "Madhuri lake", source_page: "", filename: "ar_madhuri.jpg" }
    ]
  },
  {
    id: 'meghalaya',
    name: 'Meghalaya',
    flag: '🇮🇳',
    region: 'Northeast India',
    isHub: false,
    locationIndex: 8,
    subtitle: 'Shillong & Cherrapunji',
    snowProbability: 'None',
    snowDescription: 'No Snow (Misty & Green). Perfect for waterfalls.',
    temperature: '5°C to 15°C',
    visaStatus: 'None',
    visaDetails: 'No Permit Required.',
    description: 'Abode of Clouds. Not snowy, but incredibly romantic with misty hills, waterfalls, and living root bridges.',
    highlights: [
      'Living Root Bridges',
      'Dawki River - Crystal clear waters',
      'Nohkalikai Falls',
      'Mawlynnong'
    ],
    itinerary: [
      { day: "Day 1", title: "Shillong Arrival", details: "Drive from Guwahati to Shillong. Stop at Umiam Lake. Explore Police Bazar in the evening.", image: "mg_root_bridge.jpg" },
      { day: "Day 2", title: "Shillong Sightseeing", details: "Visit Don Bosco Museum, Elephant Falls, and Shillong Peak. Drive to Laitlum Canyons for sunset.", image: "mg_nohkalikai.jpg" },
      { day: "Day 3", title: "Cherrapunji Waterfalls", details: "Drive to Cherrapunji. Visit Nohkalikai Falls, Seven Sisters Falls, and Mawsmai Cave.", image: "mg_nohkalikai.jpg" },
      { day: "Day 4", title: "Double Decker Root Bridge", details: "Trek to the Double Decker Living Root Bridge in Nongriat (3000 steps). Relax at the natural pools.", image: "mg_root_bridge.jpg" },
      { day: "Day 5", title: "Dawki & Mawlynnong", details: "Drive to Dawki for a boat ride on the crystal clear Umngot River. Visit Mawlynnong (Cleanest Village).", image: "mg_dawki.jpg" },
      { day: "Day 6", title: "Departure", details: "Drive back to Guwahati for departure." }
    ],
    accommodationOptions: [
      { name: "Polo Orchid Resort", type: "Resort", rating: "4.3/5", costPerNight: 6000, description: "Clifftop resort in Cherrapunji with stunning waterfall views." },
      { name: "Aerodene Cottage", type: "Homestay", rating: "4.7/5", costPerNight: 4500, description: "Charming heritage cottage in Shillong with lovely gardens." }
    ],
    activitiesPool: [
      { title: "Boating Dawki", cost: 800, description: "River boat ride" },
      { title: "Caving Mawsmai", cost: 100, description: "Cave entry" },
      { title: "Root Bridge Trek Guide", cost: 1000, description: "Guided trek" },
      { title: "Waterfall Entry", cost: 50, description: "Viewpoint fees" }
    ],
    costs: {
      flights: "₹5,000 - 8,000",
      accommodation: "₹15,000 - 25,000",
      transport: "₹10,000 - 15,000",
      food: "₹8,000 - 10,000",
      activities: "₹2,000 - 5,000",
      total: "₹35,000 - 55,000",
      minTotal: 35000,
      maxTotal: 55000,
      granular: {
        flightEstimate: 10000,
        visa: 0,
        dailyFood: 1000,
        dailyTransport: 4000,
        dailyAccommodation: 4000
      }
    },
    foodInfo: {
      score: 3,
      availability: "Medium",
      description: "Shillong has great cafes. Local Khasi food is meat-based, but standard Indian veg is easy to find."
    },
    safety: "Very safe.",
    images: [
      { title: "Living root bridges", source_page: "", filename: "mg_root_bridge.jpg" },
      { title: "Dawki river", source_page: "", filename: "mg_dawki.jpg" },
      { title: "Nohkalikai Falls", source_page: "", filename: "mg_nohkalikai.jpg" }
    ]
  },
  {
    id: 'assam',
    name: 'Assam',
    flag: '🇮🇳',
    region: 'Northeast India',
    isHub: true,
    locationIndex: 7,
    subtitle: 'Wildlife & Tea Gardens',
    snowProbability: 'None',
    snowDescription: 'No Snow. Pleasant winter weather.',
    temperature: '10°C to 25°C',
    visaStatus: 'None',
    visaDetails: 'No Permit Required.',
    description: 'Gateway to Northeast India. Famous for one-horned rhinos, mighty Brahmaputra river, and sprawling tea estates.',
    highlights: [
      'Kaziranga National Park - Rhinos',
      'Majuli Island - River culture',
      'Kamakhya Temple',
      'Tea Garden Stays'
    ],
    itinerary: [
      { day: "Day 1", title: "Guwahati Arrival", details: "Arrive in Guwahati. Visit Kamakhya Temple. Evening River Cruise on the Brahmaputra.", image: "as_guwahati.jpg" },
      { day: "Day 2", title: "Kaziranga National Park", details: "Drive to Kaziranga (4-5 hrs). Visit the Orchid Park and cultural center. Overnight in Kaziranga.", image: "as_kaziranga.jpg" },
      { day: "Day 3", title: "Jungle Safari", details: "Early morning Elephant Safari. Afternoon Jeep Safari in the Central/Western range to spot Rhinos.", image: "as_kaziranga.jpg" },
      { day: "Day 4", title: "Majuli Island", details: "Drive to Jorhat and take a ferry to Majuli Island. Explore the Satras (monasteries) and mask-making culture.", image: "as_tea.jpg" },
      { day: "Day 5", title: "Majuli to Jorhat", details: "Morning village walk in Majuli. Ferry back to Jorhat. Visit a Tea Estate.", image: "as_tea.jpg" },
      { day: "Day 6", title: "Departure", details: "Depart from Jorhat or drive back to Guwahati for flight." }
    ],
    accommodationOptions: [
      { name: "Iora The Retreat", type: "Resort", rating: "4.5/5", costPerNight: 5500, description: "Luxury resort in Kaziranga with spa and great food." },
      { name: "Borgos Resort", type: "Resort", rating: "4.3/5", costPerNight: 6000, description: "Wildlife resort nestled in the forest." }
    ],
    activitiesPool: [
      { title: "Jeep Safari", cost: 2500, description: "Per jeep ride" },
      { title: "Elephant Safari", cost: 1500, description: "Per person" },
      { title: "River Cruise Dinner", cost: 2000, description: "Brahmaputra cruise" },
      { title: "Majuli Ferry", cost: 100, description: "Govt ferry" }
    ],
    costs: {
      flights: "₹5,000 - 8,000",
      accommodation: "₹15,000 - 25,000",
      transport: "₹12,000 - 18,000",
      food: "₹8,000 - 12,000",
      activities: "₹10,000 - 15,000",
      total: "₹40,000 - 65,000",
      minTotal: 40000,
      maxTotal: 65000,
      granular: {
        flightEstimate: 10000,
        visa: 0,
        dailyFood: 1000,
        dailyTransport: 3000,
        dailyAccommodation: 3500
      }
    },
    foodInfo: {
      score: 4,
      availability: "High",
      description: "Assamese Thali has great veg options (Khar, Aloo Pitika). Very easy to be vegetarian here."
    },
    safety: "Safe.",
    images: [
      { title: "Kaziranga", source_page: "", filename: "as_kaziranga.jpg" },
      { title: "Guwahati", source_page: "", filename: "as_guwahati.jpg" },
      { title: "Tea gardens", source_page: "", filename: "as_tea.jpg" }
    ]
  },
  {
    id: 'nagaland',
    name: 'Nagaland',
    flag: '🇮🇳',
    region: 'Northeast India',
    isHub: false,
    locationIndex: 9,
    subtitle: 'Hornbill Festival Special',
    snowProbability: 'Low',
    snowDescription: 'Chilly, but snow is rare except in high peaks like Dzukou.',
    temperature: '4°C to 18°C',
    visaStatus: 'Permit Required',
    visaDetails: 'ILP Required.',
    description: 'Land of Festivals. Your dates coincide with the famous Hornbill Festival (Dec 1-10), a massive cultural extravaganza.',
    highlights: [
      'Hornbill Festival (Kisama Village)',
      'Dzukou Valley Trek',
      'Kohima War Cemetery',
      'Tribal Culture'
    ],
    itinerary: [
      { day: "Day 1", title: "Dimapur to Kohima", details: "Arrive Dimapur. Drive to Kohima. Visit local market.", image: "ng_kisama.jpg" },
      { day: "Day 2", title: "Hornbill Festival", details: "Full day at Kisama Heritage Village for the Hornbill Festival. Witness tribal dances and songs.", image: "ng_hornbill.jpg" },
      { day: "Day 3", title: "Khonoma Village", details: "Visit Khonoma, Asia's first Green Village. Learn about Angami history and conservation.", image: "ng_kisama.jpg" },
      { day: "Day 4", title: "Dzukou Valley Trek", details: "Trek to the breathtaking Dzukou Valley (Valley of Flowers). Overnight camping or return.", image: "ng_dzukou.jpg" },
      { day: "Day 5", title: "Kohima War Cemetery", details: "Visit the WWII Cemetery and State Museum. More festival activities in the evening.", image: "ng_hornbill.jpg" },
      { day: "Day 6", title: "Departure", details: "Drive back to Dimapur for departure." }
    ],
    accommodationOptions: [
      { name: "Hotel Japfu", type: "Hotel", rating: "4.0/5", costPerNight: 3500, description: "Government hotel with reliable amenities and good location." },
      { name: "Akim Homestay", type: "Homestay", rating: "4.8/5", costPerNight: 2500, description: "Warm hospitality and authentic local food." }
    ],
    activitiesPool: [
      { title: "Hornbill Entry", cost: 100, description: "Festival entry daily" },
      { title: "Dzukou Trek Guide", cost: 2000, description: "Guide for trek" },
      { title: "Camera Fee", cost: 100, description: "At festival" },
      { title: "Heritage Village", cost: 50, description: "Kisama entry" }
    ],
    costs: {
      flights: "₹8,000 - 12,000",
      accommodation: "₹20,000 - 35,000 (Peak season)",
      transport: "₹15,000 - 20,000",
      food: "₹10,000 - 15,000",
      activities: "₹5,000 - 8,000",
      total: "₹50,000 - 80,000",
      minTotal: 50000,
      maxTotal: 80000,
      granular: {
        flightEstimate: 14000,
        visa: 0,
        dailyFood: 1200,
        dailyTransport: 4000,
        dailyAccommodation: 4000
      }
    },
    foodInfo: {
      score: 2,
      availability: "Low",
      description: "Heavily meat-based (Pork/Beef). Vegetarian options exist (boiled veg, rice, dal) but variety is limited."
    },
    safety: "Safe during festival time.",
    images: [
      { title: "Hornbill Festival", source_page: "", filename: "ng_hornbill.jpg" },
      { title: "Dzukou Valley", source_page: "", filename: "ng_dzukou.jpg" },
      { title: "Kisama Village", source_page: "", filename: "ng_kisama.jpg" }
    ]
  },
  {
    id: 'tripura',
    name: 'Tripura',
    flag: '🇮🇳',
    region: 'Northeast India',
    isHub: false,
    locationIndex: 10,
    subtitle: 'Palaces & Rock Carvings',
    snowProbability: 'None',
    snowDescription: 'No snow. Mild pleasant winter.',
    temperature: '12°C to 26°C',
    visaStatus: 'None',
    visaDetails: 'No Permit Required.',
    description: 'Offbeat heritage. Famous for Neermahal (Water Palace) and Unakoti (Rock carvings).',
    highlights: [
      'Unakoti - Angkor Wat of Northeast',
      'Neermahal - Palace in the middle of a lake',
      'Ujjayanta Palace',
      'Jampui Hills'
    ],
    itinerary: [
      { day: "Day 1", title: "Agartala & Ujjayanta Palace", details: "Arrival in Agartala. Visit the grand Ujjayanta Palace and State Museum.", image: "tp_sepahijala.jpg" },
      { day: "Day 2", title: "Neermahal Water Palace", details: "Day trip to Melaghar. Boat ride to Neermahal, the only water palace in Eastern India.", image: "tp_neermahal.jpg" },
      { day: "Day 3", title: "Unakoti Rock Carvings", details: "Long drive to Unakoti to see the massive rock-cut Shiva heads and sculptures.", image: "tp_unakoti.jpg" },
      { day: "Day 4", title: "Sepahijala Sanctuary", details: "Visit Sepahijala Wildlife Sanctuary to see Clouded Leopards and Spectacled Monkeys.", image: "tp_sepahijala.jpg" },
      { day: "Day 5", title: "Departure", details: "Visit the Indo-Bangla border (Akhaura) if time permits. Fly out." }
    ],
    accommodationOptions: [
      { name: "Hotel Sonar Tori", type: "Hotel", rating: "4.1/5", costPerNight: 3500, description: "Reliable mid-range hotel with good dining." },
      { name: "Ginger Agartala", type: "Hotel", rating: "4.0/5", costPerNight: 3000, description: "Standard business hotel with clean rooms." }
    ],
    activitiesPool: [
      { title: "Neermahal Boat", cost: 500, description: "Boat ride" },
      { title: "Unakoti Entry", cost: 50, description: "Site entry" },
      { title: "Palace Entry", cost: 100, description: "Ujjayanta Palace" },
      { title: "Sepahijala Zoo", cost: 200, description: "Wildlife park" }
    ],
    costs: {
      flights: "₹6,000 - 10,000",
      accommodation: "₹12,000 - 20,000",
      transport: "₹10,000 - 15,000",
      food: "₹8,000 - 10,000",
      activities: "₹2,000 - 4,000",
      total: "₹35,000 - 55,000",
      minTotal: 35000,
      maxTotal: 55000,
      granular: {
        flightEstimate: 10000,
        visa: 0,
        dailyFood: 900,
        dailyTransport: 2500,
        dailyAccommodation: 3000
      }
    },
    foodInfo: {
      score: 4,
      availability: "High",
      description: "Bengali influence means plenty of vegetarian options (rice, dal, sabzi, fries)."
    },
    safety: "Safe.",
    images: [
      { title: "Unakoti", source_page: "", filename: "tp_unakoti.jpg" },
      { title: "Sepahijala", source_page: "", filename: "tp_sepahijala.jpg" },
      { title: "Neermahal", source_page: "", filename: "tp_neermahal.jpg" }
    ]
  }
];