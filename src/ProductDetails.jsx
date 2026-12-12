
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  ArrowLeft,
  ShoppingCart,
  Star,
  ShieldCheck
} from "lucide-react";

import { fetchProducts } from "./productSlice";

import {
  selectProductById,
  selectProductStatus
} from "./ProductsSelectors";

import { addToCart } from "./cartSlice";

export default function ProductDetails() {

  const { id } = useParams();
  const dispatch = useDispatch();

  const product = useSelector((state) =>
    selectProductById(state, Number(id))
  );

  const status = useSelector(selectProductStatus);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  if (!product && status === "loading") {
    return (
      <div className="status-panel">
        <div className="spinner" />
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="status-panel">
        <h2>Product not found</h2>
        <Link to="/" className="primary-button">
          Back to shop
        </Link>
      </div>
    );
  }

  return (
    <main className="detail-page">

      <Link to="/" className="back-link">
        <ArrowLeft size={17} />
        Back to shop
      </Link>

      <div className="detail-card">

        <div className="detail-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="detail-info">

          <span className="category-label">
            {product.category}
          </span>

          <h1>{product.title}</h1>

          <div className="rating">
            <Star size={17} fill="currentColor" />
            {product.rating.rate}
            <small>
              ({product.rating.count} reviews)
            </small>
          </div>

          <div className="detail-price">
            ${product.price.toFixed(2)}
          </div>

          <p>{product.description}</p>

          <div className="detail-perk">
            <ShieldCheck size={18} />
            Quality pick from our demo collection
          </div>

          <button
            className="primary-button wide-button"
            onClick={() => dispatch(addToCart(product))}
          >
            <ShoppingCart size={18} />
            Add to cart
          </button>

        </div>
      </div>
    </main>
  );
}
