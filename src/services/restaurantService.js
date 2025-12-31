import { calculateDistance } from './geolocation';

/**
 * Restaurant Service
 * In a production app, this would connect to Google Places API, Yelp API, or similar
 * For now, using mock data that simulates real restaurant information
 */

// Mock restaurant data
const mockRestaurants = [
  {
    id: '1',
    name: 'The Golden Spoon',
    latitude: 37.7749,
    longitude: -122.4194,
    rating: 4.5,
    reviewCount: 342,
    priceLevel: 3,
    cuisine: 'Italian',
    phone: '(415) 555-0123',
    address: '123 Market St, San Francisco, CA 94102',
    menu: 'https://example.com/menu',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400'
  },
  {
    id: '2',
    name: 'Sushi Paradise',
    latitude: 37.7849,
    longitude: -122.4094,
    rating: 4.8,
    reviewCount: 521,
    priceLevel: 4,
    cuisine: 'Japanese',
    phone: '(415) 555-0124',
    address: '456 Pine St, San Francisco, CA 94108',
    menu: 'https://example.com/menu',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400'
  },
  {
    id: '3',
    name: 'Burger Haven',
    latitude: 37.7649,
    longitude: -122.4294,
    rating: 4.2,
    reviewCount: 789,
    priceLevel: 2,
    cuisine: 'American',
    phone: '(415) 555-0125',
    address: '789 Mission St, San Francisco, CA 94103',
    menu: 'https://example.com/menu',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400'
  },
  {
    id: '4',
    name: 'Taste of India',
    latitude: 37.7949,
    longitude: -122.3994,
    rating: 4.6,
    reviewCount: 423,
    priceLevel: 2,
    cuisine: 'Indian',
    phone: '(415) 555-0126',
    address: '321 Valencia St, San Francisco, CA 94110',
    menu: 'https://example.com/menu',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400'
  },
  {
    id: '5',
    name: 'Mediterranean Breeze',
    latitude: 37.7549,
    longitude: -122.4394,
    rating: 4.4,
    reviewCount: 267,
    priceLevel: 3,
    cuisine: 'Mediterranean',
    phone: '(415) 555-0127',
    address: '654 Castro St, San Francisco, CA 94114',
    menu: 'https://example.com/menu',
    image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=400'
  },
  {
    id: '6',
    name: 'Taco Fiesta',
    latitude: 37.7449,
    longitude: -122.4494,
    rating: 4.3,
    reviewCount: 612,
    priceLevel: 1,
    cuisine: 'Mexican',
    phone: '(415) 555-0128',
    address: '987 Mission St, San Francisco, CA 94103',
    menu: 'https://example.com/menu',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'
  },
  {
    id: '7',
    name: 'Le Bistro Parisien',
    latitude: 37.8049,
    longitude: -122.4394,
    rating: 4.7,
    reviewCount: 298,
    priceLevel: 4,
    cuisine: 'French',
    phone: '(415) 555-0129',
    address: '147 Nob Hill, San Francisco, CA 94108',
    menu: 'https://example.com/menu',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400'
  },
  {
    id: '8',
    name: 'Thai Orchid',
    latitude: 37.7349,
    longitude: -122.4594,
    rating: 4.5,
    reviewCount: 445,
    priceLevel: 2,
    cuisine: 'Thai',
    phone: '(415) 555-0130',
    address: '258 Clement St, San Francisco, CA 94118',
    menu: 'https://example.com/menu',
    image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400'
  },
  {
    id: '9',
    name: 'Pizzeria Napoli',
    latitude: 37.7249,
    longitude: -122.4694,
    rating: 4.6,
    reviewCount: 867,
    priceLevel: 2,
    cuisine: 'Italian',
    phone: '(415) 555-0131',
    address: '369 Columbus Ave, San Francisco, CA 94133',
    menu: 'https://example.com/menu',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400'
  },
  {
    id: '10',
    name: 'Steakhouse Prime',
    latitude: 37.8149,
    longitude: -122.4094,
    rating: 4.9,
    reviewCount: 534,
    priceLevel: 4,
    cuisine: 'Steakhouse',
    phone: '(415) 555-0132',
    address: '741 Embarcadero, San Francisco, CA 94111',
    menu: 'https://example.com/menu',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400'
  },
  {
    id: '11',
    name: 'Dragon Wok',
    latitude: 37.7649,
    longitude: -122.4794,
    rating: 4.1,
    reviewCount: 391,
    priceLevel: 1,
    cuisine: 'Chinese',
    phone: '(415) 555-0133',
    address: '852 Grant Ave, San Francisco, CA 94108',
    menu: 'https://example.com/menu',
    image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400'
  },
  {
    id: '12',
    name: 'Vegan Delights',
    latitude: 37.7549,
    longitude: -122.3894,
    rating: 4.4,
    reviewCount: 276,
    priceLevel: 2,
    cuisine: 'Vegan',
    phone: '(415) 555-0134',
    address: '963 Haight St, San Francisco, CA 94117',
    menu: 'https://example.com/menu',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400'
  },
  {
    id: '13',
    name: 'Seoul Kitchen',
    latitude: 37.7949,
    longitude: -122.4594,
    rating: 4.7,
    reviewCount: 412,
    priceLevel: 3,
    cuisine: 'Korean',
    phone: '(415) 555-0135',
    address: '147 Geary St, San Francisco, CA 94102',
    menu: 'https://example.com/menu',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400'
  },
  {
    id: '14',
    name: 'Coffee & Crepes',
    latitude: 37.7449,
    longitude: -122.4194,
    rating: 4.3,
    reviewCount: 523,
    priceLevel: 2,
    cuisine: 'Cafe',
    phone: '(415) 555-0136',
    address: '258 Fillmore St, San Francisco, CA 94117',
    menu: 'https://example.com/menu',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400'
  },
  {
    id: '15',
    name: 'Seafood Wharf',
    latitude: 37.8249,
    longitude: -122.4194,
    rating: 4.5,
    reviewCount: 678,
    priceLevel: 3,
    cuisine: 'Seafood',
    phone: '(415) 555-0137',
    address: '789 Fishermans Wharf, San Francisco, CA 94133',
    menu: 'https://example.com/menu',
    image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=400'
  }
];

/**
 * Fetch restaurants within a radius of the user's location
 * @param {Object} userLocation - User's latitude and longitude
 * @param {number} radiusInMiles - Search radius in miles
 * @returns {Promise<Array>} Array of restaurants with distance
 */
export const getRestaurants = async (userLocation, radiusInMiles = 30) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const { latitude: userLat, longitude: userLon } = userLocation;

  // Calculate distance for each restaurant and filter by radius
  const restaurantsWithDistance = mockRestaurants
    .map(restaurant => {
      const distance = calculateDistance(
        userLat,
        userLon,
        restaurant.latitude,
        restaurant.longitude
      );

      return {
        ...restaurant,
        distance: parseFloat(distance.toFixed(1))
      };
    })
    .filter(restaurant => restaurant.distance <= radiusInMiles);

  return restaurantsWithDistance;
};

/**
 * Get price level description
 * @param {number} priceLevel - Price level (1-4)
 * @returns {string} Price level as dollar signs
 */
export const getPriceLabel = (priceLevel) => {
  return '$'.repeat(priceLevel);
};

/**
 * Get all unique cuisine types
 * @returns {Array<string>} List of cuisine types
 */
export const getCuisineTypes = () => {
  const cuisines = [...new Set(mockRestaurants.map(r => r.cuisine))];
  return cuisines.sort();
};
