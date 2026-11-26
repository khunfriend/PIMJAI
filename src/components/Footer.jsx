import { Instagram, Facebook, TikTok, YouTube, ArrowUp } from './Icons.jsx';
import { shortAbout } from '../data/brand.js';

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-about">{shortAbout}</p>
      <div className="logo">
        <span className="logo-main">Lumière</span>
        <span className="logo-sub">Parfum</span>
      </div>
      <nav className="footer-links">
        {['Shop', 'About Us', 'FAQ', 'Contact'].map((l) => <a key={l} href="#">{l}</a>)}
      </nav>
      <div className="socials">
        <a href="#" aria-label="Instagram"><Instagram /></a>
        <a href="#" aria-label="Facebook"><Facebook /></a>
        <a href="#" aria-label="TikTok"><TikTok /></a>
        <a href="#" aria-label="YouTube"><YouTube /></a>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Lumière Parfum. All rights reserved.</p>
      <button className="to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
        <ArrowUp />
      </button>
    </footer>
  );
}
