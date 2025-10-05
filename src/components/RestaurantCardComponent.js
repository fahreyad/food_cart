const RestaurantCardComponent = (props) => {
  const { address, restaurantName, type, parkingLot, image } = props.restaurant;
  return (
    <div className="restaurant-card">
      {/* <img src={image} alt={restaurantName} /> */}
      <h2>{restaurantName}</h2>
      <p>{address}</p>
      <p>{type}</p>
      <p>{parkingLot ? <span>Parking Available</span> : <span>No Parking</span>}</p>
    </div>
  );
};
export default RestaurantCardComponent;