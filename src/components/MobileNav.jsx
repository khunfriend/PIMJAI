import { useEffect, useState } from 'react';
import { HeartIcon, BagIcon } from './Icons.jsx';

const HomeIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 11 12 4l8 7v9H4v-9Z" /><path d="M10 20v-5h4v5" /></svg>
);
const GridIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="4" y="4" width="7" height="7" /><rect x="13" y="4" width="7" height="7" /><rect x="4" y="13" width="7" height="7" /><rect x="13" y="13" width="7" height="7" /></svg>
);
const BookIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"><path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1V5Z" /><path d="M12 6v14" /></svg>
);

const sections = ['home', 'collection', 'story'];

// แถบเมนูล่างแบบแอป — แสดงเฉพาะจอมือถือ (ซ่อนด้วย CSS บนจอใหญ่)
export default function MobileNav({ cartCount, wishCount, onCartClick }) {
  const [active, setActive] = useState('home');

  // ไฮไลต์เมนูตาม section ที่อยู่กลางจอ
  useEffect(() => {
    const onScroll = () => {
      const mid = window.innerHeight / 2;
      let current = sections[0];
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < mid) current = id;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const items = [
    { id: 'home', label: 'Home', icon: <HomeIcon /> },
    { id: 'collection', label: 'Shop', icon: <GridIcon /> },
    { id: 'story', label: 'Story', icon: <BookIcon /> },
  ];

  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {items.map((it) => (
        <button key={it.id} className={active === it.id ? 'active' : ''} onClick={() => go(it.id)}>
          {it.icon}<span>{it.label}</span>
        </button>
      ))}
      <button onClick={() => go('collection')} aria-label="Wishlist">
        <span className="ico"><HeartIcon />{wishCount > 0 && <i className="dot">{wishCount}</i>}</span><span>Saved</span>
      </button>
      <button onClick={onCartClick} aria-label="Bag">
        <span className="ico"><BagIcon />{cartCount > 0 && <i className="dot">{cartCount}</i>}</span><span>Bag</span>
      </button>
    </nav>
  );
}
