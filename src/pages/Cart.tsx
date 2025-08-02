import { useDispatch, useSelector } from 'react-redux';
import type{ RootState } from '../app/store';
import { removeFromCart } from '../feature/cart/cartSlice';

export default function Cart() {
  const { items } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Your Cart</h2>
      {items.map(item => (
        <div key={item.id}>
          <img src={item.image} alt={item.title} width="50" />
          <p>{item.title}</p>
          <p>Qty: {item.quantity}</p>
          <p>Total: ${(item.quantity * item.price).toFixed(2)}</p>
          <button onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
        </div>
      ))}
    </div>
  );
}