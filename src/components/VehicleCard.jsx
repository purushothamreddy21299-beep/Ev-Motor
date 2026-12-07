import './VehicleCard.css';

function VehicleCard({ category, name, description, image }) {
  return (
    <article className="vehicle-card">
      {image ? (
        <img className="vehicle-card-image" src={image} alt={name} />
      ) : (
        <div className="vehicle-card-placeholder">
          {category} photo goes here
        </div>
      )}

      <div className="vehicle-card-info">
        <p className="vehicle-card-category">{category}</p>
        <h3>{name}</h3>
        <p>{description}</p>
      </div>
    </article>
  );
}

export default VehicleCard;