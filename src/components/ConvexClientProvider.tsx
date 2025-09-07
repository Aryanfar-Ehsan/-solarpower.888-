"use client";

import { ConvexReactClient } from "convex/react";
import { ConvexProvider } from "convex/react";
import React from "react";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL!;
const client = new ConvexReactClient(convexUrl);

export default function ConvexClientProvider({ children }: { children: React.ReactNode }) {
  return <ConvexProvider client={client}>{children}</ConvexProvider>;
}
