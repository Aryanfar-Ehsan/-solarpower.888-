import NextAuth from "next-auth";
import { authOptions } from "@/auth"; // یا مسیر نسبی "../../../../auth"

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
