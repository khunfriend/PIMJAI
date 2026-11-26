import { useState } from 'react';
import Bottle from './Bottle.jsx';
import { HeartIcon } from './Icons.jsx';
import { formatPrice } from '../data/products.js';

export default function ProductCard({ product, onAdd, onWish, wished }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAdd(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="card">
      <div className={`card-media theme-${product.theme}`}>
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <>
            <div className="flower f1" /><div className="flower f2" /><div className="flower f3" />
            <Bottle className="card-bottle" liquid={product.liquid} label={product.name} />
          </>
        )}
        <button className={`wish ${wished ? 'on' : ''}`} onClick={() => onWish(product.id)} aria-label="Add to wishlist">
          <HeartIcon />
        </button>
      </div>
      <div className="card-body">
        <h3>{product.name}</h3>
        <p className="notes">{product.notes.join(' · ')}</p>
        <p className="price">{formatPrice(product.price)}</p>
        <button className="btn btn-dark" onClick={handleAdd}>{added ? 'Added ✓' : 'Add to Cart'}</button>
      </div>
    </article>
  );
}
