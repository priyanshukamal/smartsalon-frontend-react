export const SALONS = [
  {
    id: 1,
    name: 'Elite Hair Studio',
    area: 'Connaught Place, Delhi',
    rating: 4.8,
    reviews: 120,
    wait: 20,
    emoji: '✂️',
    gradient: 'linear-gradient(135deg, #f43f5e, #a855f7)',
    tags: ['Hair Cut', 'Color', 'Styling', 'Facial'],
    about:
      'Elite Hair Studio has been Delhi most-loved hair destination since 2010. Our award-winning stylists bring global techniques to every appointment.',
    services: [
      { name: 'Hair Cut', price: '₹300–₹800', duration: 45, icon: '✂️' },
      { name: 'Hair Color', price: '₹1500–₹3000', duration: 120, icon: '🎨' },
      { name: 'Hair Styling', price: '₹500–₹1200', duration: 60, icon: '💈' },
      { name: 'Facial', price: '₹800–₹2000', duration: 75, icon: '🧖‍♀️' },
    ],
    photos: ['✂️', '💇‍♀️', '🌟'],
  },
  {
    id: 2,
    name: 'Glamour Zone',
    area: 'Khan Market, Delhi',
    rating: 4.6,
    reviews: 89,
    wait: 35,
    emoji: '💅',
    gradient: 'linear-gradient(135deg, #0ea5e9, #14b8a6)',
    tags: ['Manicure', 'Pedicure', 'Facial', 'Waxing'],
    about:
      'Glamour Zone specialises in nail art and skin treatments. Walk in dull, walk out radiant – that is our promise.',
    services: [
      { name: 'Manicure', price: '₹400–₹900', duration: 40, icon: '💅' },
      { name: 'Pedicure', price: '₹500–₹1100', duration: 50, icon: '🦶' },
      { name: 'Facial', price: '₹900–₹2200', duration: 80, icon: '🧖‍♀️' },
      { name: 'Waxing', price: '₹200–₹700', duration: 30, icon: '✨' },
    ],
    photos: ['💅', '🌸', '✨'],
  },
  {
    id: 3,
    name: 'Royal Beauty',
    area: 'Lajpat Nagar, Delhi',
    rating: 4.7,
    reviews: 156,
    wait: 10,
    emoji: '🧖‍♀️',
    gradient: 'linear-gradient(135deg, #22c55e, #3b82f6)',
    tags: ['Bridal', 'Hair Styling', 'Spa'],
    about:
      'Royal Beauty is the go-to destination for brides and special occasions. Luxurious spa packages, bridal packages, and expert makeup artists.',
    services: [
      { name: 'Bridal Makeup', price: '₹5000–₹15000', duration: 180, icon: '👰' },
      { name: 'Hair Styling', price: '₹600–₹1500', duration: 60, icon: '💇‍♀️' },
      { name: 'Spa Package', price: '₹2000–₹4500', duration: 120, icon: '🛁' },
      { name: 'Pre-Bridal', price: '₹3000–₹8000', duration: 150, icon: '🌺' },
    ],
    photos: ['🧖‍♀️', '👰', '🛁'],
  },
  {
    id: 4,
    name: 'Luxe Lounge',
    area: 'South Extension, Delhi',
    rating: 4.9,
    reviews: 204,
    wait: 45,
    emoji: '🌸',
    gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    tags: ['Premium Hair', 'Skin Care', 'Threading'],
    about:
      'Luxe Lounge redefines luxury beauty care. With premium products and expert hands, every visit is an indulgent escape from the everyday.',
    services: [
      { name: 'Premium Hair Cut', price: '₹800–₹1500', duration: 60, icon: '✂️' },
      { name: 'Skin Care', price: '₹1200–₹3000', duration: 90, icon: '🌿' },
      { name: 'Threading', price: '₹50–₹200', duration: 20, icon: '🧵' },
      { name: 'Full Makeover', price: '₹3000–₹7000', duration: 150, icon: '💎' },
    ],
    photos: ['🌸', '💎', '🌿'],
  },
  {
    id: 5,
    name: 'The Grooming Hub',
    area: 'Vasant Kunj, Delhi',
    rating: 4.5,
    reviews: 73,
    wait: 15,
    emoji: '💈',
    gradient: 'linear-gradient(135deg, #6366f1, #ec4899)',
    tags: ['Beard Styling', 'Hair Cut', 'Skin Care'],
    about:
      'Delhi s premier men s grooming destination. Classic barber traditions meet modern techniques for the contemporary gentleman.',
    services: [
      { name: 'Classic Hair Cut', price: '₹250–₹600', duration: 35, icon: '✂️' },
      { name: 'Beard Styling', price: '₹300–₹700', duration: 30, icon: '🧔' },
      { name: 'Head Massage', price: '₹400–₹800', duration: 40, icon: '💆' },
      { name: 'Skin Care', price: '₹700–₹1500', duration: 60, icon: '🌿' },
    ],
    photos: ['💈', '🧔', '✂️'],
  },
  {
    id: 6,
    name: 'Serenity Spa & Salon',
    area: 'Greater Kailash, Delhi',
    rating: 4.8,
    reviews: 188,
    wait: 25,
    emoji: '🌺',
    gradient: 'linear-gradient(135deg, #84cc16, #06b6d4)',
    tags: ['Spa', 'Facial', 'Hair Styling', 'Waxing'],
    about:
      'Step into pure serenity. Our holistic approach combines ancient Ayurvedic wisdom with modern beauty science for total well-being.',
    services: [
      { name: 'Aromatherapy Spa', price: '₹2500–₹5000', duration: 120, icon: '🌿' },
      { name: 'Gold Facial', price: '₹2000–₹4000', duration: 90, icon: '✨' },
      { name: 'Hair Styling', price: '₹700–₹1800', duration: 60, icon: '💇‍♀️' },
      { name: 'Full Body Waxing', price: '₹1500–₹3000', duration: 90, icon: '🌸' },
    ],
    photos: ['🌺', '🌿', '✨'],
  },
];

export const TIMES = [
  '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM',
  '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM',
];

export const ALL_TAGS = ['All', ...new Set(SALONS.flatMap((s) => s.tags))];

export const DASHBOARD_BOOKINGS = [
  { name: 'Priya Sharma', service: 'Hair Cut', time: '3:00 PM', avatar: 'PS', status: 'pending' },
  { name: 'Rahul Kumar', service: 'Hair Color', time: '4:00 PM', avatar: 'RK', status: 'pending' },
  { name: 'Anjali Gupta', service: 'Facial', time: '5:30 PM', avatar: 'AG', status: 'confirmed' },
  { name: 'Meera Patel', service: 'Manicure', time: '6:00 PM', avatar: 'MP', status: 'pending' },
  { name: 'Suresh Singh', service: 'Beard Styling', time: '6:30 PM', avatar: 'SS', status: 'confirmed' },
];
