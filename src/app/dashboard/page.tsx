import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { LayoutDashboard, Settings, BookOpen, Users } from "lucide-react";
import LogoutButton from "@/components/auth/LogoutButton";

export default async function DashboardPage() {
    const session = await auth();

    if (!session?.user) {
        redirect("/login");
    }

    const { role, name, email } = session.user;

    // Définition des contenus spécifiques selon le rôle
    const renderRoleSpecificContent = () => {
        switch (role) {
            case "STUDENT":
                return (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        <div className="glass p-6 rounded-2xl border-l-4 border-l-blue-500">
                            <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><BookOpen className="text-blue-400" /> Mes Cours</h3>
                            <p className="text-gray-400">Aucun cours vidéo prévu aujourd'hui.</p>
                            <button className="mt-4 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-all">Rechercher un professeur</button>
                        </div>
                        <div className="glass p-6 rounded-2xl border-l-4 border-l-purple-500">
                            <h3 className="text-xl font-bold mb-2">Ma progression</h3>
                            <p className="text-gray-400">0% des objectifs hebdomadaires atteints.</p>
                        </div>
                    </div>
                );
            case "TEACHER":
                return (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                        <div className="glass p-6 rounded-2xl border-l-4 border-l-green-500">
                            <h3 className="text-xl font-bold mb-2 flex items-center gap-2"><Users className="text-green-400" /> Mes Élèves</h3>
                            <p className="text-2xl font-black mt-2">0</p>
                            <p className="text-gray-400 text-sm">Élèves actifs ce mois-ci.</p>
                        </div>
                        <div className="glass p-6 rounded-2xl border-l-4 border-l-blue-500">
                            <h3 className="text-xl font-bold mb-2">Revenus générés</h3>
                            <p className="text-2xl font-black mt-2 text-white">0 FCFA</p>
                            <p className="text-gray-400 text-sm">Disponible pour retrait.</p>
                        </div>
                    </div>
                );
            case "SCHOOL_ADMIN":
                return (
                    <div className="glass p-8 mt-8 rounded-2xl text-center border border-white/10">
                        <h3 className="text-2xl font-bold mb-2">Espace Établissement</h3>
                        <p className="text-gray-400">Gérez vos professeurs affiliés et publiez vos annonces de recrutement éducatif.</p>
                        <button className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-medium transition-all">Compléter le profil de l'école</button>
                    </div>
                );
            default:
                return <p className="mt-8 text-gray-400">Interface Parent / Autre en cours de construction...</p>;
        }
    };

    return (
        <div className="min-h-screen bg-black text-white flex">
            {/* Sidebar minimaliste God-Tier */}
            <aside className="w-64 border-r border-white/10 glass hidden md:flex flex-col p-6">
                <div className="mb-10 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold">e+</div>
                    <span className="text-xl font-bold tracking-tight">educ+</span>
                </div>

                <nav className="flex-1 space-y-2">
                    <a href="#" className="flex items-center gap-3 px-4 py-3 bg-blue-500/10 text-blue-400 rounded-xl font-medium border border-blue-500/20">
                        <LayoutDashboard className="w-5 h-5" /> Tableau de bord
                    </a>
                    <a href="#" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl font-medium transition-all">
                        <Settings className="w-5 h-5" /> Paramètres
                    </a>
                </nav>

                <LogoutButton />
            </aside>

            {/* Zone Principale */}
            <main className="flex-1 p-8 md:p-12 overflow-y-auto">
                <header className="mb-12">
                    <h1 className="text-3xl md:text-4xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                        Bienvenue, {name || "Utilisateur"}
                    </h1>
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider border border-blue-500/30">
                            {role}
                        </span>
                        <span className="text-gray-500 text-sm">{email}</span>
                    </div>
                </header>

                {renderRoleSpecificContent()}

            </main>
        </div>
    );
}
