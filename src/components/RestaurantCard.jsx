import { getPriceLabel } from '../services/restaurantService';
import './RestaurantCard.css';

const RestaurantCard = ({ restaurant }) => {
  const {
    name,
    rating,
    reviewCount,
    priceLevel,
    cuisine,
    phone,
    address,
    distance,
    menu,
    image
  } = restaurant;

  return (
    <div className="restaurant-card">
      <div className="restaurant-image-container">
        <img
          src={image}
          alt={name}
          className="restaurant-image"
          loading="lazy"
        />
        <div className="distance-badge">{distance} mi</div>
      </div>

      <div className="restaurant-info">
        <div className="restaurant-header">
          <h3 className="restaurant-name">{name}</h3>
          <div className="restaurant-rating">
            <span className="star">★</span>
            <span className="rating-value">{rating}</span>
            <span className="review-count">({reviewCount})</span>
          </div>
        </div>

        <div className="restaurant-meta">
          <span className="cuisine-tag">{cuisine}</span>
          <span className="price-level">{getPriceLabel(priceLevel)}</span>
        </div>

        <div className="restaurant-details">
          <div className="detail-item">
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="detail-text">{address}</span>
          </div>

          <div className="detail-item">
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <a href={`tel:${phone}`} className="detail-text phone-link">{phone}</a>
          </div>
        </div>

        {menu && (
          <a
            href={menu}
            target="_blank"
            rel="noopener noreferrer"
            className="menu-button"
          >
            View Menu
          </a>
        )}
      </div>
    </div>
  );
};

export default RestaurantCard;
