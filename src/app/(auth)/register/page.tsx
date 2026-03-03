"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { registerUser } from "@/actions/authActions";
import { GraduationCap, User, BookOpen, Building2 } from "lucide-react";
import Scene from "@/components/3d/Scene";

export default function RegisterPage() {
    const [role, setRole] = useState("STUDENT");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const roles = [
        { id: "STUDENT", label: "Élève", icon: <User className="w-5 h-5" /> },
        { id: "PARENT", label: "Parent", icon: <User className="w-5 h-5" /> },
        { id: "TEACHER", label: "Professeur", icon: <BookOpen className="w-5 h-5" /> },
        { id: "SCHOOL_ADMIN", label: "École", icon: <Building2 className="w-5 h-5" /> },
    ];

    async function handleSubmit(formData: FormData) {
        formData.append("role", role);
        const result = await registerUser(formData);

        if (result?.error) {
            setError(result.error);
        } else if (result?.success) {
            setSuccess(true);
            setTimeout(() => {
                window.location.href = "/login";
            }, 2000);
        }
    }

    return (
        <main className="relative min-h-screen bg-black text-white flex items-center justify-center p-6 selection:bg-primary selection:text-white">
            {/* Fond 3D Optionnel */}
            <Scene />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 w-full max-w-md glass p-8 rounded-2xl shadow-2xl"
            >
                <div className="flex flex-col items-center mb-8">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4">
                        <GraduationCap className="w-7 h-7 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold">Rejoindre educ+</h1>
                    <p className="text-gray-400 text-sm text-center mt-2">Créez votre compte pour accéder à l'écosystème éducatif d'excellence.</p>
                </div>

                {success ? (
                    <div className="p-4 bg-green-500/20 text-green-400 border border-green-500/30 rounded-lg text-center font-medium">
                        Inscription réussie ! Redirection vers la connexion...
                    </div>
                ) : (
                    <form action={handleSubmit} className="space-y-6">

                        {/* Rôle Selector */}
                        <div className="grid grid-cols-2 gap-3">
                            {roles.map((r) => (
                                <button
                                    key={r.id}
                                    type="button"
                                    onClick={() => setRole(r.id)}
                                    className={`flex flex-col items-center gap-2 p-3 border rounded-xl transition-all ${role === r.id
                                            ? "bg-blue-500/20 border-blue-500 text-blue-400"
                                            : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                                        }`}
                                >
                                    {r.icon}
                                    <span className="text-sm font-medium">{r.label}</span>
                                </button>
                            ))}
                        </div>

                        {error && <p className="text-red-400 text-sm bg-red-500/10 p-3 rounded-lg border border-red-500/20">{error}</p>}

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300">Prénom</label>
                                <input required name="firstName" type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300">Nom</label>
                                <input required name="lastName" type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 transition-colors" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Email</label>
                            <input required name="email" type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 transition-colors" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Mot de passe</label>
                            <input required name="password" type="password" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 transition-colors" />
                        </div>

                        <button type="submit" className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 font-semibold transition-colors mt-6 shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)]">
                            Créer mon compte
                        </button>
                        <p className="text-center text-sm text-gray-400 mt-4">
                            Déjà un compte ? <a href="/login" className="text-blue-400 hover:underline">Se connecter</a>
                        </p>
                    </form>
                )}
            </motion.div>
        </main>
    );
}
