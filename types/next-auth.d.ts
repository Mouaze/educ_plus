import NextAuth, { type DefaultSession } from "next-auth"

// Extension des types par défaut de NextAuth pour inclure notre ID système et notre Rôle personnalisé.
declare module "next-auth" {
    interface Session {
        user: {
            id: string
            role: string
        } & DefaultSession["user"]
    }

    interface User {
        id: string
        role: string
        firstName?: string | null
        lastName?: string | null
    }
}
