import ProductCard from './ProductCard.jsx';
import { products } from '../data/products.js';

export default function Collection({ onAdd, onWish, wishlist }) {
  return (
    <section id="collection" className="collection">
      <div className="silk silk-light" />
      <div className="ribbon ribbon-left" /><div className="ribbon ribbon-right" />
      <div className="container">
        <header className="section-head">
          <p className="eyebrow line">Our Collection</p>
          <h2>The Lumière Collection</h2>
          <p className="italic">Timeless scents, forever elegance.</p>
        </header>
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} onWish={onWish} wished={wishlist.includes(p.id)} />
          ))}
        </div>
      </div>
    </section>
  );
}
