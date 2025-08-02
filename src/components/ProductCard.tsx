import type { Product } from '../types';
import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addtoCart } from '../feature/cart/cartSlice';

function ProductCard({ product }: { product: Product }) {
    const dispatch = useDispatch();
    return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} loading="lazy" />
        <h3>{product.title}</h3>
        <p>${product.price}</p>
      </Link>
      <button onClick={() => dispatch(addtoCart(product))}>Add to Cart</button>
    </div >
  );
}
export default memo(ProductCard);