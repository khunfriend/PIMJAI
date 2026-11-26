import { ArrowRight } from './Icons.jsx';

export default function Story() {
  return (
    <section id="story" className="story">
      <div className="story-bg" role="img" aria-label="Woman spraying Lumière perfume among red roses" />
      <div className="story-content">
        <p className="eyebrow">Our Story</p>
        <h2>Lumière Parfum</h2>
        <p className="story-tagline">Crafted with passion, inspired by elegance.</p>
        <p className="story-text">
          A luxury fragrance brand that captures the essence of sophistication and timeless beauty.
        </p>
        <a href="#" className="btn btn-outline">Learn More <ArrowRight /></a>
      </div>
    </section>
  );
}
