
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import {
  CheckCircle2,
  CreditCard,
  MapPin
} from "lucide-react";

import {
  selectCartItems,
  selectCartTotals
} from "./cartSelectors";

import { clearCart } from "./cartSlice";
import { placeOrder } from "./orderSlice";

export default function Checkout() {

  const items = useSelector(selectCartItems);
  const totals = useSelector(selectCartTotals);

  const user = useSelector(
    (state) => state.auth.user
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [payment, setPayment] = useState("Cash on delivery");
  const [error, setError] = useState("");

  const submit = (event) => {
    event.preventDefault();

    if (!items.length) {
      setError("Your cart is empty.");
      return;
    }

    if (!address.trim() || !phone.trim()) {
      setError("Please enter address and phone number.");
      return;
    }

    const order = {
      customer: user,

      items: items.map(
        ({ id, title, price, quantity, image }) => ({
          id,
          title,
          price,
          quantity,
          image
        })
      ),

      totals,
      address,
      phone,
      payment
    };

    dispatch(placeOrder(order));
    dispatch(clearCart());

    navigate("/orders");
  };

  if (!items.length) {
    return (
      <main className="empty-state">
        <h1>Nothing to checkout yet.</h1>
        <Link to="/" className="primary-button">
          Explore products
        </Link>
      </main>
    );
  }

  return (
    <main className="checkout-page">

      <div className="section-heading">
        <div>
          <span className="eyebrow purple">
            ALMOST THERE
          </span>
          <h2>Secure <span>checkout.</span></h2>
        </div>
      </div>

      <form
        className="checkout-layout"
        onSubmit={submit}
      >

        <section className="checkout-form">

          <h2>
            <MapPin size={20} />
            Delivery details
          </h2>

          <label>
            Full name
            <input
              value={user?.name || ""}
              readOnly
            />
          </label>

          <label>
            Email
            <input
              value={user?.email || ""}
              readOnly
            />
          </label>

          <label>
            Delivery address
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter complete delivery address"
              rows="3"
            />
          </label>

          <label>
            Phone number
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Your contact number"
            />
          </label>

          <h2>
            <CreditCard size={20} />
            Payment method
          </h2>

          <select
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
          >
            <option>Cash on delivery</option>
            <option>UPI (demo)</option>
            <option>Credit / Debit card (demo)</option>
          </select>

          {error && (
            <p className="error-text">{error}</p>
          )}

          <button
            className="primary-button wide-button"
            type="submit"
          >
            Place order
            <CheckCircle2 size={18} />
          </button>

        </section>

        <aside className="summary-card">

          <h2>Your order</h2>

          {items.map((item) => (
            <div className="checkout-item" key={item.id}>
              <span>
                {item.title} × {item.quantity}
              </span>

              <b>
                ${(item.price * item.quantity).toFixed(2)}
              </b>
            </div>
          ))}

          <div className="summary-line">
            <span>Subtotal</span>
            <b>${totals.subtotal.toFixed(2)}</b>
          </div>

          <div className="summary-line">
            <span>Discount</span>
            <b>−${totals.discount.toFixed(2)}</b>
          </div>

          <div className="summary-line">
            <span>Tax</span>
            <b>${totals.tax.toFixed(2)}</b>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <strong>${totals.total.toFixed(2)}</strong>
          </div>

          <small className="demo-note">
            Demo checkout. No real payment is processed.
          </small>

        </aside>
      </form>
    </main>
  );
}
