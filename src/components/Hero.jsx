import { useEffect, useState } from 'react';
import { ArrowRight } from './Icons.jsx';
import { heroSlides } from '../data/products.js';

export default function Hero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % heroSlides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const s = heroSlides[idx];

  return (
    <section id="home" className="hero">
      <div className="hero-bg" role="img" aria-label="Lumière Rouge Rose perfume with red roses on silk" />

      <div className="hero-content" key={idx}>
        <p className="eyebrow">{s.eyebrow}</p>
        <h1 className="hero-title">{s.title}</h1>
        <p className="hero-subtitle">{s.subtitle}</p>
        <p className="hero-tagline">{s.tagline}</p>
        <a href="#collection" className="btn btn-outline"
           onClick={(e) => { e.preventDefault(); document.getElementById('collection').scrollIntoView({ behavior: 'smooth' }); }}>
          Explore Collection <ArrowRight />
        </a>
        <div className="slider-dots">
          {heroSlides.map((_, i) => (
            <button key={i} className={i === idx ? 'active' : ''} onClick={() => setIdx(i)}>
              {String(i + 1).padStart(2, '0')}
            </button>
          ))}
          <span className="slider-line"><span key={idx} className="slider-progress" /></span>
        </div>
      </div>
    </section>
  );
}
