import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectCartItems } from '../features/cart/CartSlice.jsx';
import { plantCategories } from '../data/plants.js';
import { Check, ShoppingBag } from 'lucide-react';

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const addedIds = new Set(cartItems.map((item) => item.id));

  return (
    <main className="page-shell catalog-page">
      <div className="page-heading">
        <p className="eyebrow">FIND YOUR NEW FAVORITE</p>
        <h1>Bring the outdoors in.</h1>
        <p>Explore our handpicked collection of houseplants for every kind of space.</p>
      </div>
      {plantCategories.map((category) => (
        <section className="category-section" key={category.name}>
          <div className="category-heading"><div><h2>{category.name}</h2><p>{category.description}</p></div><span>{category.plants.length} plants</span></div>
          <div className="product-grid">
            {category.plants.map((plant) => {
              const added = addedIds.has(plant.id);
              return (
                <article className="product-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} loading="lazy" />
                  <div className="product-info">
                    <p className="product-category">{category.name}</p>
                    <h3>{plant.name}</h3>
                    <p className="product-description">{plant.description}</p>
                    <div className="product-bottom"><strong>${plant.price.toFixed(2)}</strong>
                      <button className={`add-button ${added ? 'added' : ''}`} disabled={added} onClick={() => dispatch(addToCart(plant))}>
                        {added ? <><Check size={16} /> Added</> : <><ShoppingBag size={16} /> Add to Cart</>}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}