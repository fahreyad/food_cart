const RestaurantCardComponent = (props) => {
  const { name, cuisine, rating, costForTwo, image } = props.restaurant;
  return (
    <div className="restaurant-card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <p>{cuisine}</p>
      <p>{rating}</p>
      <p>{costForTwo}</p>
    </div>
  );
};
export default RestaurantCardComponent;