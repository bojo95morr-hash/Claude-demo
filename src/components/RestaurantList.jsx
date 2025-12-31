import RestaurantCard from './RestaurantCard';
import './RestaurantList.css';

const RestaurantList = ({ restaurants, loading }) => {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Finding restaurants near you...</p>
      </div>
    );
  }

  if (restaurants.length === 0) {
    return (
      <div className="empty-state">
        <svg className="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <h3>No restaurants found</h3>
        <p>Try adjusting your search radius or filters</p>
      </div>
    );
  }

  return (
    <div className="restaurant-list">
      <div className="results-header">
        <h2>Found {restaurants.length} restaurant{restaurants.length !== 1 ? 's' : ''}</h2>
      </div>
      <div className="restaurant-grid">
        {restaurants.map(restaurant => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default RestaurantList;
