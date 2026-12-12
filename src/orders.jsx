
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  PackageCheck,
  ShoppingBag
} from "lucide-react";

export default function Orders() {

  const orders = useSelector(
    (state) => state.orders.items
  );

  return (
    <main className="orders-page">

      <div className="section-heading">
        <div>
          <span className="eyebrow purple">
            YOUR SHOPPING JOURNEY
          </span>

          <h2>Order <span>history.</span></h2>
        </div>
      </div>

      {orders.length === 0 ? (

        <div className="empty-state">

          <div className="empty-icon">
            <ShoppingBag size={38} />
          </div>

          <h2>No orders yet</h2>

          <p>
            Your next favourite find is waiting.
          </p>

          <Link to="/" className="primary-button">
            Start shopping
          </Link>

        </div>

      ) : (

        orders.map((order) => (

          <article className="order-card" key={order.id}>

            <div className="order-header">

              <div>
                <span className="eyebrow purple">
                  ORDER CONFIRMED
                </span>

                <h3>{order.id}</h3>

                <small>
                  {new Date(order.createdAt).toLocaleString()}
                </small>
              </div>

              <PackageCheck size={32} />

            </div>

            <div className="order-products">

              {order.items.map((item) => (

                <div className="order-product" key={item.id}>

                  <img src={item.image} alt={item.title} />

                  <span>
                    {item.title} × {item.quantity}
                  </span>

                  <b>
                    ${(item.price * item.quantity).toFixed(2)}
                  </b>

                </div>

              ))}

            </div>

            <div className="order-footer">
              <span>Payment: {order.payment}</span>

              <strong>
                Total: ${order.totals.total.toFixed(2)}
              </strong>
            </div>

            <p className="order-address">
              Delivering to: {order.address}
            </p>

          </article>
        ))

      )}

    </main>
  );
}
