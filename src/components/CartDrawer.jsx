import { useEffect } from 'react';
import { formatPrice } from '../data/products.js';
import { navigate } from '../hooks/useHashRoute.js';

export default function CartDrawer({ open, onClose, cart }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = open ? 'hidden' : '';
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <>
      <div className={`drawer-backdrop ${open ? 'open' : ''}`} onClick={onClose} />
      <aside className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open} aria-label="Shopping bag">
        <header className="drawer-head">
          <h2>Your Bag <span>({cart.count})</span></h2>
          <button className="drawer-close" onClick={onClose} aria-label="Close">×</button>
        </header>

        {cart.items.length === 0 ? (
          <div className="drawer-empty">
            <p className="italic">Your bag is empty.</p>
            <button className="btn btn-dark" onClick={onClose}>Continue Shopping</button>
          </div>
        ) : (
          <>
            <ul className="drawer-items">
              {cart.items.map((i) => (
                <li key={i.id} className="line">
                  <img src={i.image} alt={i.name} />
                  <div className="line-info">
                    <h3>{i.name}</h3>
                    <p className="notes">{i.notes.join(' · ')}</p>
                    <div className="qty">
                      <button onClick={() => cart.setQty(i.id, i.qty - 1)} aria-label="Decrease">−</button>
                      <span>{i.qty}</span>
                      <button onClick={() => cart.setQty(i.id, i.qty + 1)} aria-label="Increase">+</button>
                    </div>
                  </div>
                  <div className="line-right">
                    <p>{formatPrice(i.price * i.qty)}</p>
                    <button className="link" onClick={() => cart.remove(i.id)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
            <footer className="drawer-foot">
              <div className="row"><span>Subtotal</span><strong>{formatPrice(cart.subtotal)}</strong></div>
              <p className="muted">Shipping & gift wrapping calculated at checkout.</p>
              <button className="btn btn-dark btn-block" onClick={() => { onClose(); navigate('/checkout'); }}>
                Checkout
              </button>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}
