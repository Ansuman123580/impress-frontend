import React, { useContext } from 'react';
import './FoodItem.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../Context/StoreContext';

const FoodItem = ({ id, name, price, description, image, inStock }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  // Backend uploads folder se image ka URL
  const imageURL = `http://localhost:4000/uploads/${image}`;

  return (
    <div className='food-item'>
      <div className="food-item-img-container">
        <img
          className='food-item-img'
          src={imageURL}
          alt={name}
          onError={(e) => e.target.src = assets.fallback_image}
        />

        {/* ✅ Stock Check */}
        {inStock ? (
          !cartItems[id] ? (
            <img
              className='add'
              onClick={() => addToCart(id)}
              src={assets.add_icon_white}
              alt="Add"
            />
          ) : (
            <div className='food-item-counter'>
              <img
                onClick={() => removeFromCart(id)}
                src={assets.remove_icon_red}
                alt="Remove"
              />
              <p>{cartItems[id]}</p>
              <img
                onClick={() => addToCart(id)}
                src={assets.add_icon_green}
                alt="Add More"
              />
            </div>
          )
        ) : (
          <span className="out-stock">Out of Stock</span>
        )}
      </div>

      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="Rating" />
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">₹{price}</p>
      </div>
    </div>
  );
};

export default FoodItem;
