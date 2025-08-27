import "./RecipeCard.css";

function RecipeCard({  image, name, description, showDetails, onViewDetails }) {
  return (
    <div className="recipecard">
      <h2>{name}</h2>
      <img src={image} alt={name} />
      
      {showDetails && <p style={{ marginTop: "15px" }}>{description}</p>}

      <button onClick={onViewDetails} style={{ marginTop: "15px" }}>
        {showDetails ? "Hide Instructions" : "View Instructions"}
      </button>
    </div>
  );
}

export default RecipeCard;
