import { ConvexReactClient, ConvexProvider } from "convex/react";
import { api } from "./_generated/api";

export const convex = new ConvexReactClient(
  process.env.NEXT_PUBLIC_CONVEX_URL || ""
);

export { ConvexProvider, api };
