import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { decreaseQuantity, increaseQuantity, removeFromCart, selectCartItems, selectCartTotal, clearCart } from '../features/cart/CartSlice.jsx';

export default function CartItem() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  if (!items.length) return (
    <main className="page-shell cart-page">
      <div className="empty-cart"><div className="empty-icon"><ShoppingBag size={34} /></div><h1>Your cart is taking a little break.</h1><p>Discover a plant that makes your space feel more like home.</p><Link className="primary-button" to="/plants">Continue Shopping</Link></div>
    </main>
  );

  return (
    <main className="page-shell cart-page">
      <div className="page-heading cart-heading"><p className="eyebrow">YOUR GREEN PICKS</p><h1>Shopping Cart</h1><p>You're just a few leafy friends away from a greener home.</p></div>
      <div className="cart-layout">
        <section className="cart-items" aria-label="Cart items">
          {items.map((item) => (
            <article className="cart-row" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-product"><h3>{item.name}</h3><p>${item.price.toFixed(2)} each</p><button className="remove-button" onClick={() => dispatch(removeFromCart(item.id))}><Trash2 size={15} /> Remove</button></div>
              <div className="quantity-control"><button aria-label={`Decrease ${item.name} quantity`} onClick={() => dispatch(decreaseQuantity(item.id))}><Minus size={15} /></button><span>{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={() => dispatch(increaseQuantity(item.id))}><Plus size={15} /></button></div>
              <strong className="line-total">${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
          <Link to="/plants" className="text-link">← Continue shopping</Link>
        </section>
        <aside className="order-summary"><p className="eyebrow">ORDER SUMMARY</p><h2>Your total</h2><div className="summary-line"><span>Items ({items.reduce((sum, item) => sum + item.quantity, 0)})</span><span>${total.toFixed(2)}</span></div><div className="summary-line"><span>Delivery</span><span>Calculated later</span></div><div className="summary-total"><span>Subtotal</span><strong>${total.toFixed(2)}</strong></div><button className="checkout-button" onClick={() => window.alert('Coming Soon! Checkout will be available soon.')}>Checkout</button><button className="clear-button" onClick={() => dispatch(clearCart())}>Clear cart</button><p className="secure-note">Thank you for choosing Paradise Nursery.</p></aside>
      </div>
    </main>
  );
}