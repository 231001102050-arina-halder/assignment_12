
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  ArrowRight
} from "lucide-react";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  applyDiscount
} from "./cartSlice";

import {
  selectCartItems,
  selectCartTotals
} from "./cartSelectors";

const money = (value) => `$${value.toFixed(2)}`;

export default function Cart() {

  const items = useSelector(selectCartItems);
  const totals = useSelector(selectCartTotals);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");

  const applyCode = () => {
    dispatch(applyDiscount(code));

    setMessage(
      code.trim().toUpperCase() === "SHOP10"
        ? "10% discount applied!"
        : "Invalid code. Try SHOP10."
    );
  };

  if (!items.length) {
    return (
      <main className="empty-state">

        <div className="empty-icon">
          <ShoppingBag size={38} />
        </div>

        <h1>Your cart is empty.</h1>

        <p>
          Add something lovely and it will show up here.
        </p>

        <Link to="/" className="primary-button">
          Continue shopping <ArrowRight size={17} />
        </Link>

      </main>
    );
  }

  return (
    <main className="cart-page">

      <div className="section-heading">
        <div>
          <span className="eyebrow purple">YOUR BAG</span>
          <h2>Shopping <span>cart.</span></h2>
        </div>

        <span className="muted">
          {items.length} different item(s)
        </span>
      </div>

      <div className="cart-layout">

        <section className="cart-items">

          {items.map((item) => (
            <article className="cart-item" key={item.id}>

              <div className="cart-thumb">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="cart-item-info">

                <span className="category-label">
                  {item.category}
                </span>

                <h3>{item.title}</h3>

                <b>{money(item.price)}</b>

                <div className="quantity-control">

                  <button
                    onClick={() =>
                      dispatch(decreaseQuantity(item.id))
                    }
                  >
                    <Minus size={14} />
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      dispatch(increaseQuantity(item.id))
                    }
                  >
                    <Plus size={14} />
                  </button>

                </div>
              </div>

              <button
                className="remove-button"
                onClick={() =>
                  dispatch(removeFromCart(item.id))
                }
                aria-label="Remove item"
              >
                <Trash2 size={18} />
              </button>

            </article>
          ))}

        </section>

        <aside className="summary-card">

          <h2>Order summary</h2>

          <div className="coupon-row">

            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Discount code"
            />

            <button onClick={applyCode}>
              Apply
            </button>

          </div>

          {message && (
            <p className={
              totals.discountValid
                ? "success-text"
                : "error-text"
            }>
              {message}
            </p>
          )}

          <div className="summary-line">
            <span>Subtotal</span>
            <b>{money(totals.subtotal)}</b>
          </div>

          <div className="summary-line">
            <span>Discount</span>
            <b className="discount-value">
              −{money(totals.discount)}
            </b>
          </div>

          <div className="summary-line">
            <span>Estimated tax (8%)</span>
            <b>{money(totals.tax)}</b>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <strong>{money(totals.total)}</strong>
          </div>

          <button
            className="primary-button wide-button"
            onClick={() => navigate("/checkout")}
          >
            Continue to checkout
            <ArrowRight size={17} />
          </button>

          <Link to="/" className="continue-link">
            Continue shopping
          </Link>

        </aside>
      </div>
    </main>
  );
}
