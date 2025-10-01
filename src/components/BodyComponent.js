import restaurants from "../../restaurants.json";
import RestaurantCardComponent from '../components/RestaurantCardComponent';
const BodyComponent = () => {
  return (
    <div className="body">
      <div className="search">
        <input type="text" placeholder="Search..." />
      </div>
      <div className="restaurant-list">
        {restaurants.map((restaurant) => (
          <RestaurantCardComponent key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </div>
  );
};
export default BodyComponent;