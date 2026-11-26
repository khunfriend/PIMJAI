import { useEffect, useState } from 'react';
import { SearchIcon, HeartIcon, BagIcon, MenuIcon } from './Icons.jsx';

const links = [
  { id: 'home', label: 'Home' },
  { id: 'collection', label: 'Collection' },
  { id: 'story', label: 'The House' },
];

export default function Header({ route, solid, cartCount, wishCount, onCartClick }) {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => {
    setActive(id);
    setOpen(false);
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    if (route !== '/') {
      window.location.hash = '/';
      setTimeout(scroll, 60);
    } else scroll();
  };

  return (
    <>
      <div className="announce">✦ Complimentary gift wrapping with every order ✦</div>
      <header className={`header ${scrolled || solid ? 'is-scrolled' : ''}`}>
        <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="Menu"><MenuIcon /></button>
        <nav className={`nav ${open ? 'is-open' : ''}`}>
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'active' : ''}
               onClick={(e) => { e.preventDefault(); go(l.id); }}>
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); go('home'); }}>
          <span className="logo-main">Lumière</span>
          <span className="logo-sub">Parfum</span>
        </a>
        <div className="header-actions">
          <button className="icon-btn" aria-label="Search"><SearchIcon /></button>
          <button className="icon-btn" aria-label="Wishlist">
            <HeartIcon />{wishCount > 0 && <span className="badge">{wishCount}</span>}
          </button>
          <button className="icon-btn" aria-label="Cart" onClick={onCartClick}>
            <BagIcon /><span className="count">{cartCount}</span>
          </button>
        </div>
      </header>
    </>
  );
}
