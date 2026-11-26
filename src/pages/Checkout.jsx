import { useState } from 'react';
import { formatPrice } from '../data/products.js';
import { navigate } from '../hooks/useHashRoute.js';

const SHIPPING = [
  { id: 'standard', label: 'Standard Delivery', desc: '3–5 business days', price: 0 },
  { id: 'express', label: 'Express Delivery', desc: '1–2 business days', price: 150 },
];
const PAYMENTS = [
  { id: 'card', label: 'Credit / Debit Card' },
  { id: 'promptpay', label: 'PromptPay QR' },
  { id: 'cod', label: 'Cash on Delivery', fee: 50 },
];
const PROMO = { LUMIERE10: 0.1 };

const empty = {
  email: '', phone: '', firstName: '', lastName: '', address: '',
  district: '', province: '', postcode: '', note: '',
  cardName: '', cardNumber: '', cardExp: '', cardCvc: '',
};

const digits = (v) => v.replace(/\D/g, '');

export default function Checkout({ cart, onPlaced }) {
  const [form, setForm] = useState(empty);
  const [shipping, setShipping] = useState('standard');
  const [payment, setPayment] = useState('card');
  const [gift, setGift] = useState(true);
  const [promoInput, setPromoInput] = useState('');
  const [promo, setPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);

  const set = (k) => (e) => {
    let v = e.target.value;
    if (k === 'cardNumber') v = digits(v).slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
    if (k === 'cardExp') v = digits(v).slice(0, 4).replace(/^(\d{2})(\d)/, '$1/$2');
    if (k === 'cardCvc') v = digits(v).slice(0, 4);
    if (k === 'phone') v = digits(v).slice(0, 10);
    if (k === 'postcode') v = digits(v).slice(0, 5);
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const shipFee = SHIPPING.find((s) => s.id === shipping).price;
  const codFee = payment === 'cod' ? 50 : 0;
  const discount = promo ? Math.round(cart.subtotal * PROMO[promo]) : 0;
  const total = cart.subtotal - discount + shipFee + codFee;

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (PROMO[code]) { setPromo(code); setPromoError(''); }
    else { setPromo(null); setPromoError('Invalid code'); }
  };

  const validate = () => {
    const e = {};
    const req = ['email', 'phone', 'firstName', 'lastName', 'address', 'district', 'province', 'postcode'];
    req.forEach((k) => { if (!form[k].trim()) e[k] = 'Required'; });
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Invalid email';
    if (form.phone && form.phone.length < 9) e.phone = 'Invalid phone number';
    if (form.postcode && form.postcode.length !== 5) e.postcode = '5 digits';
    if (payment === 'card') {
      if (!form.cardName.trim()) e.cardName = 'Required';
      if (digits(form.cardNumber).length < 15) e.cardNumber = 'Invalid card number';
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.cardExp)) e.cardExp = 'MM/YY';
      if (form.cardCvc.length < 3) e.cardCvc = 'Invalid';
    }
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.querySelector(`[name="${Object.keys(e)[0]}"]`)?.focus();
      return;
    }
    setSubmitting(true);
    // จำลองการชำระเงิน — ไม่มีการส่งข้อมูลไปที่ใด
    setTimeout(() => {
      const order = {
        id: 'LM' + Date.now().toString().slice(-8),
        items: cart.items,
        total,
        email: form.email,
        name: `${form.firstName} ${form.lastName}`,
        payment: PAYMENTS.find((p) => p.id === payment).label,
        shipping: SHIPPING.find((s) => s.id === shipping).label,
      };
      onPlaced(order);
    }, 1200);
  };

  if (cart.items.length === 0) {
    return (
      <section className="checkout checkout-empty">
        <h1>Checkout</h1>
        <p className="italic">Your bag is empty.</p>
        <button className="btn btn-dark" onClick={() => navigate('/')}>Back to Collection</button>
      </section>
    );
  }

  const Field = ({ name, label, type = 'text', placeholder, auto, span }) => (
    <label className={`field ${span ? 'span-2' : ''} ${errors[name] ? 'has-error' : ''}`}>
      <span>{label}</span>
      <input name={name} type={type} value={form[name]} onChange={set(name)} placeholder={placeholder}
             autoComplete={auto} inputMode={['phone', 'postcode', 'cardNumber', 'cardExp', 'cardCvc'].includes(name) ? 'numeric' : undefined} />
      {errors[name] && <small>{errors[name]}</small>}
    </label>
  );

  return (
    <section className="checkout">
      <div className="checkout-steps">
        <button className="link" onClick={() => navigate('/')}>Bag</button>
        <span>›</span><strong>Checkout</strong><span>›</span><span className="muted">Confirmation</span>
      </div>

      <form id="checkout-form" className="checkout-grid" onSubmit={submit} noValidate>
        <div className="checkout-main">
          <fieldset>
            <legend><span className="step-no">1</span> Contact</legend>
            <div className="fields">
              {Field({ name: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com', auto: 'email' })}
              {Field({ name: 'phone', label: 'Phone', type: 'tel', placeholder: '08x xxx xxxx', auto: 'tel' })}
            </div>
          </fieldset>

          <fieldset>
            <legend><span className="step-no">2</span> Shipping Address</legend>
            <div className="fields">
              {Field({ name: 'firstName', label: 'First name', auto: 'given-name' })}
              {Field({ name: 'lastName', label: 'Last name', auto: 'family-name' })}
              {Field({ name: 'address', label: 'Address', placeholder: 'House no., street, building', auto: 'street-address', span: true })}
              {Field({ name: 'district', label: 'District / Sub-district', auto: 'address-level3' })}
              {Field({ name: 'province', label: 'Province', auto: 'address-level1' })}
              {Field({ name: 'postcode', label: 'Postal code', auto: 'postal-code' })}
            </div>
          </fieldset>

          <fieldset>
            <legend><span className="step-no">3</span> Delivery</legend>
            <div className="options">
              {SHIPPING.map((s) => (
                <label key={s.id} className={`option ${shipping === s.id ? 'selected' : ''}`}>
                  <input type="radio" name="shipping" checked={shipping === s.id} onChange={() => setShipping(s.id)} />
                  <div><strong>{s.label}</strong><span>{s.desc}</span></div>
                  <em>{s.price ? formatPrice(s.price) : 'Free'}</em>
                </label>
              ))}
            </div>
            <label className="check">
              <input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} />
              <span>Complimentary gift wrapping with ribbon & card</span>
            </label>
          </fieldset>

          <fieldset>
            <legend><span className="step-no">4</span> Payment</legend>
            <div className="pay-tabs">
              {PAYMENTS.map((p) => (
                <button type="button" key={p.id} className={payment === p.id ? 'selected' : ''} onClick={() => setPayment(p.id)}>
                  {p.label}
                </button>
              ))}
            </div>

            {payment === 'card' && (
              <div className="fields pay-panel">
                {Field({ name: 'cardName', label: 'Name on card', auto: 'cc-name', span: true })}
                {Field({ name: 'cardNumber', label: 'Card number', placeholder: '1234 5678 9012 3456', auto: 'cc-number', span: true })}
                {Field({ name: 'cardExp', label: 'Expiry (MM/YY)', placeholder: 'MM/YY', auto: 'cc-exp' })}
                {Field({ name: 'cardCvc', label: 'CVC', placeholder: '123', auto: 'cc-csc' })}
              </div>
            )}

            {payment === 'promptpay' && (
              <div className="pay-panel promptpay">
                <QrPlaceholder />
                <div>
                  <p><strong>Scan to pay {formatPrice(total)}</strong></p>
                  <p className="muted">หลังกด "Place Order" จะได้ QR สำหรับชำระเงิน (ตัวอย่าง — ยังไม่เชื่อมระบบจริง)</p>
                </div>
              </div>
            )}

            {payment === 'cod' && (
              <div className="pay-panel">
                <p className="muted">ชำระเงินสดกับพนักงานส่งของ มีค่าธรรมเนียม {formatPrice(50)}</p>
              </div>
            )}

            <p className="demo-note">🔒 Demo checkout — ข้อมูลไม่ถูกส่งไปที่ใด และไม่มีการตัดเงินจริง</p>
          </fieldset>
        </div>

        <aside className={`summary ${summaryOpen ? 'open' : ''}`}>
          {/* มือถือ: กดเปิด/ปิดสรุปคำสั่งซื้อ */}
          <button type="button" className="summary-toggle" onClick={() => setSummaryOpen((v) => !v)} aria-expanded={summaryOpen}>
            <span>{summaryOpen ? 'Hide' : 'Show'} order summary ({cart.count})</span>
            <strong>{formatPrice(total)}</strong>
          </button>
          <h2>Order Summary</h2>
          <div className="summary-body">
          <ul>
            {cart.items.map((i) => (
              <li key={i.id}>
                <div className="thumb"><img src={i.image} alt="" /><span>{i.qty}</span></div>
                <div className="grow"><p>{i.name}</p><small>{i.notes.join(' · ')}</small></div>
                <p>{formatPrice(i.price * i.qty)}</p>
              </li>
            ))}
          </ul>

          <div className="promo">
            <input placeholder="Promo code" value={promoInput} onChange={(e) => setPromoInput(e.target.value)} />
            <button type="button" className="btn btn-outline-dark" onClick={applyPromo}>Apply</button>
          </div>
          {promoError && <small className="error">{promoError}</small>}
          {promo && <small className="ok">Code {promo} applied ✦</small>}

          <div className="totals">
            <div className="row"><span>Subtotal</span><span>{formatPrice(cart.subtotal)}</span></div>
            {discount > 0 && <div className="row"><span>Discount</span><span>− {formatPrice(discount)}</span></div>}
            <div className="row"><span>Shipping</span><span>{shipFee ? formatPrice(shipFee) : 'Free'}</span></div>
            {gift && <div className="row"><span>Gift wrapping</span><span>Free</span></div>}
            {codFee > 0 && <div className="row"><span>COD fee</span><span>{formatPrice(codFee)}</span></div>}
            <div className="row total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
          </div>

          </div>
          <button type="submit" className="btn btn-dark btn-block summary-submit" disabled={submitting}>
            {submitting ? 'Processing…' : `Place Order · ${formatPrice(total)}`}
          </button>
          <p className="muted small">Try promo code <b>LUMIERE10</b> for 10% off.</p>
        </aside>
      </form>

      {/* มือถือ: แถบยอดรวม + ปุ่มสั่งซื้อติดขอบล่าง */}
      <div className="checkout-bar">
        <div><small>Total</small><strong>{formatPrice(total)}</strong></div>
        <button type="submit" form="checkout-form" className="btn btn-dark" disabled={submitting}>
          {submitting ? 'Processing…' : 'Place Order'}
        </button>
      </div>
    </section>
  );
}

// QR ตกแต่ง (ไม่ใช่ QR จริง)
function QrPlaceholder() {
  const cells = [];
  let seed = 7;
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    seed = (seed * 9301 + 49297) % 233280;
    const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
    const on = finder
      ? (x % 14 === 0 || x % 14 === 6 || y % 14 === 0 || y % 14 === 6 || (x % 14 > 1 && x % 14 < 5 && y % 14 > 1 && y % 14 < 5))
      : seed / 233280 > 0.55;
    if (on) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
  }
  return <svg className="qr" viewBox="-1 -1 23 23" aria-label="PromptPay QR (sample)">{cells}</svg>;
}
