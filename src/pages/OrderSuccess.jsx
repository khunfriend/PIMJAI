import { formatPrice } from '../data/products.js';
import { navigate } from '../hooks/useHashRoute.js';

export default function OrderSuccess({ order }) {
  if (!order) {
    return (
      <section className="checkout checkout-empty">
        <h1>No recent order</h1>
        <button className="btn btn-dark" onClick={() => navigate('/')}>Back to Collection</button>
      </section>
    );
  }
  return (
    <section className="checkout success">
      <div className="success-mark">✦</div>
      <p className="eyebrow">Merci, {order.name}</p>
      <h1>Your order is confirmed</h1>
      <p className="italic">A confirmation has been sent to {order.email}.</p>

      <div className="success-card">
        <div className="row"><span>Order number</span><strong>#{order.id}</strong></div>
        <div className="row"><span>Delivery</span><span>{order.shipping}</span></div>
        <div className="row"><span>Payment</span><span>{order.payment}</span></div>
        <ul>
          {order.items.map((i) => (
            <li key={i.id}><span>{i.name} × {i.qty}</span><span>{formatPrice(i.price * i.qty)}</span></li>
          ))}
        </ul>
        <div className="row total"><span>Total</span><strong>{formatPrice(order.total)}</strong></div>
      </div>

      <button className="btn btn-dark" onClick={() => navigate('/')}>Continue Shopping</button>
    </section>
  );
}
