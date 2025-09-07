// src/_your_local_useMutation.ts
import { useState } from "react";

// ساده‌ترین useMutation مشابه Convex
export function useMutation(fn: (args: any) => Promise<any>) {
  const [loading, setLoading] = useState(false);

  const mutate = async (args: any) => {
    if (typeof fn !== "function") throw new Error("fn is not a function");
    setLoading(true);
    try {
      const res = await fn(args);
      setLoading(false);
      return res;
    } catch (e) {
      setLoading(false);
      throw e;
    }
  };

  return { mutate, loading };
}
