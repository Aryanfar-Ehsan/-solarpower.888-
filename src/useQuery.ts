import { useState, useEffect, useMemo } from "react";

export function useQuery<T, A>(fn: (args: A) => Promise<T>, args: A | null) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);

  // memoize کردن args تا آبجکت جدید در هر رندر ایجاد نشود
  const memoArgs = useMemo(() => args, [JSON.stringify(args)]);

  useEffect(() => {
    if (!fn || !memoArgs) return;

    let isMounted = true;

    setLoading(true);
    fn(memoArgs)
      .then(res => {
        if (isMounted) setData(res);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [fn, memoArgs]);

  return { data, loading };
}
