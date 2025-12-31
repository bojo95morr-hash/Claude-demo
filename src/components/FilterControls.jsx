import { getCuisineTypes } from '../services/restaurantService';
import './FilterControls.css';

const FilterControls = ({
  radius,
  onRadiusChange,
  sortBy,
  onSortChange,
  selectedCuisine,
  onCuisineChange,
  selectedPriceLevel,
  onPriceLevelChange
}) => {
  const cuisineTypes = getCuisineTypes();
  const radiusOptions = [10, 20, 30];
  const sortOptions = [
    { value: 'distance', label: 'Distance' },
    { value: 'rating', label: 'Rating' },
    { value: 'reviewCount', label: 'Reviews' },
    { value: 'priceLevel', label: 'Price' }
  ];
  const priceLevels = [
    { value: 'all', label: 'All Prices' },
    { value: '1', label: '$ - Inexpensive' },
    { value: '2', label: '$$ - Moderate' },
    { value: '3', label: '$$$ - Expensive' },
    { value: '4', label: '$$$$ - Very Expensive' }
  ];

  return (
    <div className="filter-controls">
      <div className="filter-section">
        <label className="filter-label">Search Radius</label>
        <div className="radius-buttons">
          {radiusOptions.map(option => (
            <button
              key={option}
              className={`radius-button ${radius === option ? 'active' : ''}`}
              onClick={() => onRadiusChange(option)}
            >
              {option} miles
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <label className="filter-label" htmlFor="sort-select">
          Sort By
        </label>
        <select
          id="sort-select"
          className="filter-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
        >
          {sortOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label className="filter-label" htmlFor="cuisine-select">
          Cuisine Type
        </label>
        <select
          id="cuisine-select"
          className="filter-select"
          value={selectedCuisine}
          onChange={(e) => onCuisineChange(e.target.value)}
        >
          <option value="all">All Cuisines</option>
          {cuisineTypes.map(cuisine => (
            <option key={cuisine} value={cuisine}>
              {cuisine}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-section">
        <label className="filter-label" htmlFor="price-select">
          Price Range
        </label>
        <select
          id="price-select"
          className="filter-select"
          value={selectedPriceLevel}
          onChange={(e) => onPriceLevelChange(e.target.value)}
        >
          {priceLevels.map(level => (
            <option key={level.value} value={level.value}>
              {level.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default FilterControls;
