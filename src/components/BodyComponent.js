import { useEffect, useState } from "react";
import RestaurantCardComponent from '../components/RestaurantCardComponent';
import ShimmerCardComponent from "./ShimmerCardComponent.js";
const BodyComponent = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    // Simulate fetching data
    const json = await fetch('https://fakerestaurantapi.runasp.net/api/Restaurant');
    const data = await json.json();
    setRestaurants(data);
    setFilteredRestaurants(data);
  }

  const handleSearchClick = () => {
    
    const filteredRestaurants = restaurants.filter((restaurant) =>
      restaurant.restaurantName.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredRestaurants(filteredRestaurants);
  }

  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
  }

  return (
    <div className="body">
      <div className="search">
        <input type="text" placeholder="" onChange={handleSearchChange} value={searchText} />
        <button onClick={handleSearchClick}>Search</button>
      </div>
      <div className="restaurant-list">
        {filteredRestaurants.length === 0 ? (
          <ShimmerCardComponent />
        ) : (
          filteredRestaurants.map((restaurant) => (
            <RestaurantCardComponent key={restaurant.restaurantID} restaurant={restaurant} />
          ))
        )}
      </div>
    </div>
  );
};
export default BodyComponent;