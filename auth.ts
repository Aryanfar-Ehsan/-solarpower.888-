// auth.ts
import NextAuth from "next-auth";
import Discord from "next-auth/providers/discord";

// اگر ایمیل هم می‌خوای، می‌تونی scope رو باز کنی:
// Discord({ authorization: { params: { scope: "identify email" } } })

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Discord()],
});
