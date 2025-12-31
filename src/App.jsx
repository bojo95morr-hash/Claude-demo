import { useState, useEffect } from 'react';
import { getCurrentLocation } from './services/geolocation';
import { getRestaurants } from './services/restaurantService';
import FilterControls from './components/FilterControls';
import RestaurantList from './components/RestaurantList';
import './App.css';

function App() {
  const [userLocation, setUserLocation] = useState(null);
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter states
  const [radius, setRadius] = useState(10);
  const [sortBy, setSortBy] = useState('distance');
  const [selectedCuisine, setSelectedCuisine] = useState('all');
  const [selectedPriceLevel, setSelectedPriceLevel] = useState('all');

  // Get user location on mount
  useEffect(() => {
    const fetchLocation = async () => {
      try {
        setLoading(true);
        const location = await getCurrentLocation();
        setUserLocation(location);
        setError(null);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchLocation();
  }, []);

  // Fetch restaurants when location or radius changes
  useEffect(() => {
    const fetchRestaurants = async () => {
      if (!userLocation) return;

      try {
        setLoading(true);
        const data = await getRestaurants(userLocation, radius);
        setRestaurants(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch restaurants');
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, [userLocation, radius]);

  // Apply filters and sorting
  useEffect(() => {
    let result = [...restaurants];

    // Filter by cuisine
    if (selectedCuisine !== 'all') {
      result = result.filter(r => r.cuisine === selectedCuisine);
    }

    // Filter by price level
    if (selectedPriceLevel !== 'all') {
      result = result.filter(r => r.priceLevel === parseInt(selectedPriceLevel));
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'distance':
          return a.distance - b.distance;
        case 'rating':
          return b.rating - a.rating;
        case 'reviewCount':
          return b.reviewCount - a.reviewCount;
        case 'priceLevel':
          return a.priceLevel - b.priceLevel;
        default:
          return 0;
      }
    });

    setFilteredRestaurants(result);
  }, [restaurants, sortBy, selectedCuisine, selectedPriceLevel]);

  const handleRadiusChange = (newRadius) => {
    setRadius(newRadius);
  };

  if (error) {
    return (
      <div className="app">
        <header className="app-header">
          <div className="header-content">
            <h1 className="app-title">🍽️ Restaurant Finder</h1>
            <p className="app-subtitle">Discover amazing restaurants near you</p>
          </div>
        </header>
        <main className="app-main">
          <div className="error-container">
            <svg className="error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <h2>Unable to Access Location</h2>
            <p>{error}</p>
            <p className="error-hint">Please enable location services in your browser to use this app.</p>
            <button
              className="retry-button"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">🍽️ Restaurant Finder</h1>
          <p className="app-subtitle">Discover amazing restaurants near you</p>
        </div>
      </header>

      <main className="app-main">
        <FilterControls
          radius={radius}
          onRadiusChange={handleRadiusChange}
          sortBy={sortBy}
          onSortChange={setSortBy}
          selectedCuisine={selectedCuisine}
          onCuisineChange={setSelectedCuisine}
          selectedPriceLevel={selectedPriceLevel}
          onPriceLevelChange={setSelectedPriceLevel}
        />

        <RestaurantList
          restaurants={filteredRestaurants}
          loading={loading}
        />
      </main>

      <footer className="app-footer">
        <p>Made with ❤️ using React & Vite</p>
      </footer>
    </div>
  );
}

export default App;
