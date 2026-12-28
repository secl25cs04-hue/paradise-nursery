import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart, Leaf } from 'lucide-react';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../features/cart/CartSlice.jsx';

export default function Navbar() {
  const count = useSelector(selectCartCount);
  return (
    <header className="navbar">
      <Link to="/" className="brand"><Leaf size={25} /> <span>Paradise Nursery</span></Link>
      <nav aria-label="Main navigation">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/plants">Plants</NavLink>
        <NavLink to="/cart" className="cart-link"><ShoppingCart size={19} /> Cart <span className="cart-count">{count}</span></NavLink>
      </nav>
    </header>
  );
}