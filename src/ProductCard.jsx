
import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "./cartSlice";

export default function ProductCard({ product }) {

  const dispatch = useDispatch();

  return (
    <article className="product-card">

      <Link
        to={`/product/${product.id}`}
        className="product-image-wrap"
      >
        <span className="product-badge">
          Popular
        </span>

        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
        />
      </Link>

      <div className="product-info">

        <span className="category-label">
          {product.category}
        </span>

        <Link
          to={`/product/${product.id}`}
          className="product-title"
        >
          {product.title}
        </Link>

        <div className="rating">
          <Star size={15} fill="currentColor" />
          {product.rating?.rate ?? "New"}
          <small>
            ({product.rating?.count ?? 0})
          </small>
        </div>

        <div className="product-bottom">

          <strong>
            ${product.price.toFixed(2)}
          </strong>

          <button
            className="add-button"
            onClick={() => dispatch(addToCart(product))}
          >
            <ShoppingCart size={16} />
            Add
          </button>

        </div>
      </div>
    </article>
  );
}
