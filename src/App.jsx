import { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Collection from './components/Collection.jsx';
import Story from './components/Story.jsx';
import Newsletter from './components/Newsletter.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const addToCart = (product) => setCart((c) => [...c, product]);
  const toggleWish = (id) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));

  return (
    <>
      <Header cartCount={cart.length} wishCount={wishlist.length} />
      <main>
        <Hero />
        <Collection onAdd={addToCart} onWish={toggleWish} wishlist={wishlist} />
        <Story />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
