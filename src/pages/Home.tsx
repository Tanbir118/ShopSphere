import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../feature/produtcs/productsSlice';
import type { RootState, AppDispatch } from '../app/store';
import ProductCard from '../components/ProductCard';
import { useInfiniteScroll } from '../hooks/infineteScroll';

const PAGE_SIZE = 10;

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const { items, status, error } = useSelector((s: RootState) => s.products);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const loadMore = useCallback(() => {
    setVisibleCount(c => Math.min(c + PAGE_SIZE, items.length));
  }, [items.length]);

  const sentinel = useInfiniteScroll(loadMore);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts());
  }, [dispatch, status]);

if (status === 'lodaing') return <p>Loading...</p>;
  if (status === 'failed') return <p>Error: {error}</p>;

  return (
    <>
      <div className="product-grid">
        {items.slice(0, visibleCount).map(p => <ProductCard key={p.id} product={p} />)}
      </div>
      {visibleCount < items.length && <div ref={sentinel}>Loading more…</div>}
    </>
  );
}