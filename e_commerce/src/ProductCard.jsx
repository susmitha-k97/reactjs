import "./ProductCard.css";

function ProductCard({ image, name, price }) {
  return (
    <div className="card">
      <span className="discount">20% OFF</span>

      <img src={image} alt={name} />

      <h3>{name}</h3>

      <p className="rating">⭐⭐⭐⭐☆</p>

      <p className="price">{price}</p>

      <button>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
