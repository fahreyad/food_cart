import { useEffect, useState } from "react";
import RestaurantCardComponent from '../components/RestaurantCardComponent';
import ShimmerCardComponent from "./ShimmerCardComponent.js";
const BodyComponent = () => {
  const [restaurants, setRestaurants] = useState([]);
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    // Simulate fetching data
    const json = await fetch('https://fakerestaurantapi.runasp.net/api/Restaurant');
    const data = await json.json();
    setRestaurants(data);
  }

  return (
    <div className="body">
      <div className="search">
        <input type="text" placeholder="Search..." />
      </div>
      <div className="restaurant-list">
        {restaurants.length === 0 ? (
          <ShimmerCardComponent />
        ) : (
          restaurants.map((restaurant) => (
            <RestaurantCardComponent key={restaurant.restaurantID} restaurant={restaurant} />
          ))
        )}
      </div>
    </div>
  );
};
export default BodyComponent;