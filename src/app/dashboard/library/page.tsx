import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { LayoutDashboard, BookOpen, Search, Download, PlayCircle } from "lucide-react";
import LogoutButton from "@/components/auth/LogoutButton";

export default async function LibraryPage() {
    const session = await auth();

    if (!session?.user) {
        redirect("/login");
    }

    // Récupération des ressources numériques (cours vidéo ou PDF) depuis SQLite
    const resources = await prisma.resource.findMany({
        orderBy: { createdAt: "desc" },
        take: 12,
    });

    return (
        <div className="min-h-screen bg-black text-white flex">
            {/* Sidebar God-Tier */}
            <aside className="w-64 border-r border-white/10 glass hidden md:flex flex-col p-6">
                <div className="mb-10 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold">e+</div>
                    <span className="text-xl font-bold tracking-tight">educ+</span>
                </div>
                <nav className="flex-1 space-y-2">
                    <a href="/dashboard" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl font-medium transition-all">
                        <LayoutDashboard className="w-5 h-5" /> Tableau de bord
                    </a>
                    <a href="/dashboard/library" className="flex items-center gap-3 px-4 py-3 bg-blue-500/10 text-blue-400 rounded-xl font-medium border border-blue-500/20 transition-all">
                        <BookOpen className="w-5 h-5" /> Bibliothèque E-learning
                    </a>
                </nav>
                <LogoutButton />
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 md:p-12 overflow-y-auto w-full">
                <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h1 className="text-3xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                            Bibliothèque Numérique
                        </h1>
                        <p className="text-gray-400 text-sm">Accédez aux meilleurs cours, PDF et exercices de nos professeurs d'élite.</p>
                    </div>

                    <div className="relative w-full md:w-72">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Rechercher un cours..."
                            className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 text-sm transition-all"
                        />
                    </div>
                </header>

                {resources.length === 0 ? (
                    <div className="glass p-12 rounded-2xl text-center flex flex-col items-center justify-center border-dashed border-white/20">
                        <BookOpen className="w-12 h-12 text-gray-500 mb-4" />
                        <h3 className="text-xl font-semibold text-gray-300">Aucune ressource disponible</h3>
                        <p className="text-gray-500 mt-2 max-w-md">Les professeurs de l'écosystème educ+ n'ont pas encore publié de cours vidéo ou de fichiers numériques.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {resources.map((resource: any) => (
                            <div key={resource.id} className="glass rounded-2xl overflow-hidden group hover:-translate-y-1 transition-all duration-300 border border-white/5 hover:border-blue-500/30">
                                <div className="h-40 bg-white/5 relative flex items-center justify-center">
                                    {resource.category === "COURS_VIDEO" ?
                                        <PlayCircle className="w-12 h-12 text-blue-400" /> :
                                        <Download className="w-12 h-12 text-purple-400" />
                                    }
                                    <div className="absolute top-3 right-3 bg-black/60 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md">
                                        {resource.subject}
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h3 className="font-bold text-lg mb-1 truncate">{resource.title}</h3>
                                    <p className="text-gray-400 text-sm line-clamp-2 min-h-[40px] mb-4">{resource.description}</p>

                                    <div className="flex items-center justify-between mt-auto">
                                        <span className="font-semibold text-blue-400">
                                            {resource.price === 0 ? "Gratuit" : `${resource.price} FCFA`}
                                        </span>
                                        <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-all">
                                            {resource.price === 0 ? "Ouvrir" : "Acheter"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
