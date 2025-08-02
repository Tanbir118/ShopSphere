import { useEffect, useRef, useState } from 'react';

export function useInfiniteScroll(callback: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  const [isFetching, setIsFetching] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !isFetching) {
        setIsFetching(true);
        callback();
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [callback, isFetching]);

  useEffect(() => {
    if (isFetching) {
      setIsFetching(false);
    }
  }, [isFetching]);

  return ref;
}