import { useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Collection from './components/Collection.jsx';
import Story from './components/Story.jsx';
import Newsletter from './components/Newsletter.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import MobileNav from './components/MobileNav.jsx';
import Checkout from './pages/Checkout.jsx';
import OrderSuccess from './pages/OrderSuccess.jsx';
import useCart from './hooks/useCart.js';
import useHashRoute, { navigate } from './hooks/useHashRoute.js';

export default function App() {
  const cart = useCart();
  const route = useHashRoute();
  const [wishlist, setWishlist] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  const addToCart = (product) => {
    cart.add(product);
    setDrawerOpen(true);
  };
  const toggleWish = (id) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));

  const placeOrder = (order) => {
    setLastOrder(order);
    cart.clear();
    navigate('/success');
  };

  let page;
  if (route === '/checkout') page = <Checkout cart={cart} onPlaced={placeOrder} />;
  else if (route === '/success') page = <OrderSuccess order={lastOrder} />;
  else page = (
    <>
      <Hero />
      <Collection onAdd={addToCart} onWish={toggleWish} wishlist={wishlist} />
      <Story />
      <Newsletter />
    </>
  );

  const isShop = route !== '/checkout' && route !== '/success';

  return (
    <>
      <Header
        route={route}
        solid={!isShop}
        cartCount={cart.count}
        wishCount={wishlist.length}
        onCartClick={() => setDrawerOpen(true)}
      />
      <main className={isShop ? 'shop' : 'page-light'}>{page}</main>
      <Footer />
      {isShop && (
        <MobileNav cartCount={cart.count} wishCount={wishlist.length} onCartClick={() => setDrawerOpen(true)} />
      )}
      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} cart={cart} />
    </>
  );
}
