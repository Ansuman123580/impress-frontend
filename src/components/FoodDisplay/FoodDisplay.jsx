import React, { useContext, useEffect, useState } from 'react';
import './FoodDisplay.css';
import { StoreContext } from '../Context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';

// Helper: Get N random unique items from array
const getRandomItems = (array, count) => {
  if (!Array.isArray(array)) return [];
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext);
  const [fixedRandomItems, setFixedRandomItems] = useState([]);

  useEffect(() => {
    if (category === "All" && food_list?.length > 0) {
      setFixedRandomItems(getRandomItems(food_list, 8));
    }
  }, [category, food_list]);

  if (!food_list || food_list.length === 0) {
    return (
      <div className='food-display'>
        <h2>{category === "All" ? "Best Seller" : category}</h2>
        <p>No food items available.</p>
      </div>
    );
  }

  const displayList = category === "All"
    ? fixedRandomItems
    : food_list.filter((item) => item.category === category);

  return (
    <div className='food-display' id='food-display'>
      <h2>{category === "All" ? "Best Seller" : category}</h2>
      <div className="food-display-list">
        {displayList.map((item) => (
          <FoodItem
            key={item._id}
            id={item._id}
            name={item.name}
            description={item.description}
            price={item.price}
            image={item.image}
            inStock={item.inStock}
            packingSizes={item.packingSizes}
          />
        ))}
      </div>
    </div>
  );
};

export default FoodDisplay;
