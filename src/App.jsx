import { Routes, Route, Link } from 'react-router-dom';
import { ArrowRight, Leaf, Sprout } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import AboutUs from './components/AboutUs.jsx';
import ProductList from './components/ProductList.jsx';
import CartItem from './components/CartItem.jsx';

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-mark"><Sprout size={20} /> ROOTED IN GOOD LIVING</div>
          <h1>Paradise Nursery</h1>
          <p className="hero-tagline">A little green. A lot of good.</p>
          <p className="hero-description">Bring home the beauty of nature. Discover houseplants that turn everyday spaces into your own little paradise.</p>
          <Link to="/plants" className="primary-button">Get Started <ArrowRight size={18} /></Link>
        </div>
        <div className="hero-note"><Leaf size={16} /> Find joy in growing</div>
      </section>
      <AboutUs />
      <section className="home-cta"><p className="eyebrow">YOUR HOME, A LITTLE GREENER</p><h2>Ready to meet your new leafy friend?</h2><Link to="/plants" className="primary-button">Explore the plants <ArrowRight size={18} /></Link></section>
    </main>
  );
}

export default function App() {
  return <><Navbar /><Routes><Route path="/" element={<Home />} /><Route path="/plants" element={<ProductList />} /><Route path="/cart" element={<CartItem />} /><Route path="*" element={<Home />} /></Routes><footer className="site-footer"><span>© {new Date().getFullYear()} Paradise Nursery</span><span>Made for greener living <Leaf size={14} /></span></footer></>;
}