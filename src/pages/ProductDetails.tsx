import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import type{ Product } from '../types';
import { useDispatch } from 'react-redux';
import { addtoCart } from '../feature/cart/cartSlice';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const dispatch = useDispatch();

  useEffect(() => {
    axios.get<Product>(`https:fakestoreapi.com/products/${id}`).then(r => setProduct(r.data));
  }, [id]);

  if (!product) return <p>Loading…</p>;

  return (
    <div className="product-detail">
      <img src={product.image} alt={product.title} width={200} />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <h3>${product.price}</h3>
    <button onClick={() => dispatch(addtoCart(product))}>Add to Cart</button>
    </div>
  );
}