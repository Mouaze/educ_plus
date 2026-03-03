"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { signIn } from "next-auth/react";
import { GraduationCap } from "lucide-react";
import Scene from "@/components/3d/Scene";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        const res = await signIn("credentials", {
            email,
            password,
            redirect: false,
        });

        if (res?.error) {
            setError("Identifiants incorrects.");
            setLoading(false);
        } else {
            router.push("/dashboard");
        }
    }

    return (
        <main className="relative min-h-screen bg-black text-white flex items-center justify-center p-6 selection:bg-primary selection:text-white">
            <Scene />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative z-10 w-full max-w-md glass p-10 rounded-2xl shadow-2xl"
            >
                <div className="flex flex-col items-center mb-10">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20">
                        <GraduationCap className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-extrabold tracking-tight">Bon retour</h1>
                    <p className="text-gray-400 text-sm text-center mt-3">Connectez-vous à votre espace educ+</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-sm text-center">
                            {error}
                        </motion.div>
                    )}

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Email professionnel ou personnel</label>
                        <input
                            required
                            name="email"
                            type="email"
                            placeholder="vous@exemple.com"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:bg-white/10 transition-all"
                        />
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <label className="text-sm font-medium text-gray-300">Mot de passe</label>
                            <a href="#" className="text-xs text-blue-400 hover:text-blue-300 transition-colors">Oublié ?</a>
                        </div>
                        <input
                            required
                            name="password"
                            type="password"
                            placeholder="••••••••"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-blue-500 focus:bg-white/10 transition-all"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 font-semibold transition-all shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)] disabled:opacity-50 flex justify-center items-center"
                    >
                        {loading ? (
                            <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : "Se connecter"}
                    </button>

                    <p className="text-center text-sm text-gray-400 mt-6 pt-4 border-t border-white/10">
                        Nouveau sur educ+ ? <a href="/register" className="text-blue-400 hover:text-blue-300 font-medium transition-colors">Créer un compte</a>
                    </p>
                </form>
            </motion.div>
        </main>
    );
}
