// src/_your_local_useMutation.ts
import { useState } from "react";
import { PageData } from "./types"; // مسیر فایل type

export function useMutation(fn: (args: PageData) => Promise<PageData | string>) {
  const [loading, setLoading] = useState(false);

  const mutate = async (args: PageData) => {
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
