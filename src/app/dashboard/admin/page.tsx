import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { Users, BookOpen, ShieldAlert, Activity, DollarSign } from "lucide-react";

export default async function SuperAdminDashboard() {
    const session = await auth();

    // Sécurité Règle 10 : Vérification stricte du rôle Super Admin
    if (!session?.user || session.user.role !== "SUPER_ADMIN") {
        redirect("/dashboard"); // Redirection furtive pour les non-admins
    }

    // Agrégation des statistiques Plateforme
    const totalUsers = await prisma.user.count();
    const totalTeachers = await prisma.teacherProfile.count();
    const totalResources = await prisma.resource.count();

    return (
        <div className="min-h-screen bg-black text-white p-6 md:p-12">
            <header className="mb-12">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 text-sm font-bold mb-4">
                    <ShieldAlert className="w-4 h-4" />
                    ACCÈS RESTREINT (SUPER ADMIN)
                </div>
                <h1 className="text-4xl font-extrabold tracking-tight">Centre de Commandement</h1>
                <p className="text-gray-400 mt-2">Vue consolidée de l'écosystème educ+ en temps réel.</p>
            </header>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <div className="glass p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-blue-500/20 transition-all"></div>
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-blue-500/20 rounded-xl text-blue-400">
                            <Users className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-semibold text-green-400 bg-green-400/10 px-2 py-1 rounded-full">+12% ce mois</span>
                    </div>
                    <h3 className="text-3xl font-bold">{totalUsers}</h3>
                    <p className="text-gray-400 text-sm mt-1">Utilisateurs Inscrits</p>
                </div>

                <div className="glass p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-purple-500/20 transition-all"></div>
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-purple-500/20 rounded-xl text-purple-400">
                            <BookOpen className="w-6 h-6" />
                        </div>
                    </div>
                    <h3 className="text-3xl font-bold">{totalResources}</h3>
                    <p className="text-gray-400 text-sm mt-1">Ressources Numériques</p>
                </div>

                <div className="glass p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-yellow-500/20 transition-all"></div>
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-yellow-500/20 rounded-xl text-yellow-400">
                            <Activity className="w-6 h-6" />
                        </div>
                    </div>
                    <h3 className="text-3xl font-bold">{totalTeachers}</h3>
                    <p className="text-gray-400 text-sm mt-1">Professeurs Actifs</p>
                </div>

                <div className="glass p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-green-500/20 transition-all"></div>
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-green-500/20 rounded-xl text-green-400">
                            <DollarSign className="w-6 h-6" />
                        </div>
                    </div>
                    <h3 className="text-3xl font-bold">0 XOF</h3>
                    <p className="text-gray-400 text-sm mt-1">Revenus Générés (Commissions)</p>
                </div>
            </div>

            {/* Admin Quick Actions */}
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass p-8 rounded-3xl border border-white/10">
                    <h2 className="text-2xl font-bold mb-6">Gestion des Utilisateurs</h2>
                    <p className="text-gray-400 mb-6 text-sm">Action rapide pour bannir un utilisateur, valider le diplôme d'un professeur ou nommer de nouveaux administrateurs locaux.</p>
                    <button className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all text-sm font-semibold">
                        Ouvrir l'Annuaire
                    </button>
                </div>
                <div className="glass p-8 rounded-3xl border border-white/10">
                    <h2 className="text-2xl font-bold mb-6">Modération du Contenu</h2>
                    <p className="text-gray-400 mb-6 text-sm">Vérifier les nouvelles ressources vidéos mises en ligne par les professeurs avant publication définitive sur la plateforme.</p>
                    <button className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all text-sm font-semibold">
                        File d'Attente (0)
                    </button>
                </div>
            </section>
        </div>
    );
}
