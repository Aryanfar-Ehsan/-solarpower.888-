import { useState, useEffect } from "react";

export function useQuery<T, A>(fn: (args: A) => Promise<T>, args: A) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    if (typeof fn !== "function") {
      console.error("fn باید یک تابع باشد!", fn);
      return;
    }

    setLoading(true);
    fn(args)
      .then(res => {
        if (isMounted) setData(res);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [fn, args]);

  return { data, loading };
}
