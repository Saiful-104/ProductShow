import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';

// Default demo users (always available)
const defaultUsers = [
  {
    id: '1',
    name: 'Test User',
    email: 'test@example.com',
    password: bcrypt.hashSync('password123', 10),
  },
];

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        // 1. Check default hardcoded users first
        const defaultUser = defaultUsers.find(
          (u) => u.email === credentials.email
        );
        if (defaultUser) {
          const isValid = bcrypt.compareSync(
            credentials.password,
            defaultUser.password
          );
          if (isValid) {
            return {
              id: defaultUser.id,
              name: defaultUser.name,
              email: defaultUser.email,
            };
          }
          return null;
        }

        // 2. Check registered users saved as JSON in the special API route
        try {
       //   const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
       const baseUrl = process.env.NEXTAUTH_URL; 
          const res = await fetch(`${baseUrl}/api/users`);
          if (res.ok) {
            const registeredUsers = await res.json();
            const found = registeredUsers.find(
              (u) => u.email === credentials.email
            );
            if (found) {
              const isValid = bcrypt.compareSync(
                credentials.password,
                found.password
              );
              if (isValid) {
                return {
                  id: found.id,
                  name: found.name,
                  email: found.email,
                };
              }
            }
          }
        } catch (err) {
          console.error('Error fetching registered users:', err);
        }

        return null;
      },
    }),
  ],
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    async redirect({ url, baseUrl }) {
      return baseUrl;
    },
    async jwt({ token, user }) {
      if (user) token.id = user.id;
      return token;
    },
    async session({ session, token }) {
      if (session.user) session.user.id = token.id;
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };