"use server"

import prisma from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { signIn } from "@/lib/auth"

export async function registerUser(formData: FormData) {
    const email = formData.get("email") as string
    const password = formData.get("password") as string
    const firstName = formData.get("firstName") as string
    const lastName = formData.get("lastName") as string
    const role = formData.get("role") as string // "STUDENT", "TEACHER", etc.

    if (!email || !password || !firstName || !lastName || !role) {
        return { error: "Tous les champs sont requis." }
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) {
        return { error: "Cet email est déjà utilisé." }
    }

    // Hashage du mot de passe (God-Tier security)
    const passwordHash = await bcrypt.hash(password, 12)

    try {
        // Créer l'utilisateur dans une transaction
        const newUser = await prisma.$transaction(async (tx: any) => {
            const user = await tx.user.create({
                data: {
                    email,
                    passwordHash,
                    firstName,
                    lastName,
                    role,
                },
            })

            // Création du profil spécifique selon le rôle
            if (role === "STUDENT") {
                await tx.studentProfile.create({
                    data: { userId: user.id, level: "Non défini" },
                })
            } else if (role === "TEACHER") {
                await tx.teacherProfile.create({
                    data: { userId: user.id },
                })
            } else if (role === "PARENT") {
                await tx.parentProfile.create({
                    data: { userId: user.id },
                })
            } else if (role === "SCHOOL_ADMIN") {
                await tx.schoolProfile.create({
                    data: { userId: user.id, name: "Nouvelle École" },
                })
            }

            return user
        })

        // Connexion automatique après inscription (Optionnel, ou redirect vers /login)
        return { success: true }
    } catch (error) {
        console.error("Registration error:", error)
        return { error: "Une erreur est survenue lors de l'inscription." }
    }
}
