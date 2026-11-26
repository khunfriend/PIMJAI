import { useLayoutEffect, useRef, useState } from 'react';
import { slogan, story } from '../data/brand.js';

export default function Story() {
  const [idx, setIdx] = useState(0);
  const [height, setHeight] = useState();
  const touchX = useRef(null);
  const slides = useRef([]);
  const last = story.length - 1;

  // ให้ความสูงกล่องเท่ากับย่อหน้าที่กำลังแสดง
  useLayoutEffect(() => {
    const measure = () => setHeight(slides.current[idx]?.offsetHeight);
    measure();
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener('resize', measure);
  }, [idx]);

  const go = (i) => setIdx(Math.max(0, Math.min(last, i)));

  // ปัดนิ้วซ้าย/ขวาบนมือถือ
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
    touchX.current = null;
  };

  return (
    <section id="story" className="story">
      <div className="story-bg" role="img" aria-label="Woman spraying Lumière perfume among red roses" />
      <div className="story-content">
        <p className="eyebrow">Our Story</p>
        <h2>Lumière Parfum</h2>
        <p className="story-tagline">{slogan.en}</p>
        <p className="story-slogan-th">{slogan.th}</p>

        <div className="story-slider" style={{ height }} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
             aria-roledescription="carousel" aria-label="Brand story">
          <div className="story-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
            {story.map((p, i) => (
              <p key={i} ref={(el) => { slides.current[i] = el; }} className="story-slide" aria-hidden={i !== idx}
                 aria-roledescription="slide" aria-label={`${i + 1} of ${story.length}`}>
                {p}
              </p>
            ))}
          </div>
        </div>

        <div className="story-nav">
          <button className="story-arrow" onClick={() => go(idx - 1)} disabled={idx === 0} aria-label="Previous paragraph">←</button>
          <div className="story-dots">
            {story.map((_, i) => (
              <button key={i} className={i === idx ? 'active' : ''} onClick={() => go(i)} aria-label={`Paragraph ${i + 1}`} />
            ))}
          </div>
          <button className="story-arrow" onClick={() => go(idx + 1)} disabled={idx === last} aria-label="Next paragraph">→</button>
          <span className="story-count">{String(idx + 1).padStart(2, '0')} / {String(story.length).padStart(2, '0')}</span>
        </div>
      </div>
    </section>
  );
}
