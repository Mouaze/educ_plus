import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Video, Mic, MicOff, VideoOff, PhoneOff, MessageSquare, Users as UsersIcon, Settings } from "lucide-react";
import LogoutButton from "@/components/auth/LogoutButton";

export default async function ClassroomPage() {
    const session = await auth();

    if (!session?.user) {
        redirect("/login");
    }

    const { role, name } = session.user;

    // Interface simulant une classe virtuelle (Exemple d'intégration avec Daily.co ou Agora)
    return (
        <div className="min-h-screen bg-black text-white flex flex-col md:flex-row">
            <main className="flex-1 flex flex-col relative bg-[#0a0a0a]">
                {/* Top Bar Classroom */}
                <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 glass absolute top-0 left-0 right-0 z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-red-500/20 text-red-500 flex items-center justify-center animate-pulse">
                            <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                        </div>
                        <span className="font-semibold text-lg tracking-tight">Cours de Mathématiques (Terminale D)</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm font-medium">
                        <span className="text-gray-400">01:24:05</span>
                        <button className="p-2 text-gray-400 hover:text-white transition-colors bg-white/5 rounded-lg border border-white/10">
                            <Settings className="w-5 h-5" />
                        </button>
                    </div>
                </header>

                {/* Grid Vidéo */}
                <div className="flex-1 p-6 pt-24 grid grid-cols-1 lg:grid-cols-4 gap-4 pb-24 overflow-hidden">
                    {/* Professeur Vue Principale */}
                    <div className="lg:col-span-3 relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 group">
                        {/* Fausse vidéo / Placeholder pour R3F/WebRTC */}
                        <div className="absolute inset-0 flex items-center justify-center flex-col gap-4 text-gray-500 bg-gradient-to-tr from-[#111] to-[#222]">
                            <Video className="w-16 h-16 opacity-30" />
                            <p>En attente du flux caméra du professeur...</p>
                        </div>

                        <div className="absolute bottom-4 left-4 bg-black/60 px-4 py-1.5 rounded-full text-sm font-semibold backdrop-blur-md flex items-center gap-2">
                            <span>Prof. Ouédraogo</span>
                            <Mic className="w-3 h-3 text-blue-400" />
                        </div>
                    </div>

                    {/* Élèves / Participants */}
                    <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-y-auto w-full">
                        {[1, 2, 3, 4].map(id => (
                            <div key={id} className="relative aspect-video lg:aspect-square bg-white/5 rounded-2xl border border-white/10 shrink-0 w-48 lg:w-full overflow-hidden flex items-center justify-center">
                                <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400 font-bold border border-blue-500/30">
                                    E{id}
                                </div>
                                <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-0.5 rounded-md text-xs backdrop-blur-md flex items-center gap-1">
                                    Élève {id}
                                    {id % 2 === 0 ? <MicOff className="w-3 h-3 text-red-400" /> : <Mic className="w-3 h-3 text-green-400" />}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Control Bar (Bas) */}
                <div className="h-20 border-t border-white/10 absolute bottom-0 left-0 right-0 glass flex items-center justify-center gap-4 z-10 px-6">
                    <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all border border-white/10 text-white shadow-lg">
                        <Mic className="w-5 h-5" />
                    </button>
                    <button className="w-12 h-12 rounded-full bg-red-500/10 hover:bg-red-500/20 flex items-center justify-center transition-all border border-red-500/30 text-red-500 shadow-lg relative group">
                        <VideoOff className="w-5 h-5" />
                        <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-black text-xs px-2 py-1 rounded">Activer Caméra</span>
                    </button>

                    <a href="/dashboard" className="w-16 h-12 rounded-full bg-red-600 hover:bg-red-500 flex items-center justify-center transition-all text-white font-bold ml-4 border border-red-400/30 shadow-[0_0_20px_-5px_rgba(220,38,38,0.5)]">
                        <PhoneOff className="w-5 h-5" />
                    </a>
                </div>
            </main>

            {/* Sidebar Chat (Droite) */}
            <aside className="w-full md:w-80 border-l border-white/10 glass flex flex-col h-screen md:h-auto">
                <div className="h-16 border-b border-white/10 flex items-center px-6 gap-3 font-semibold">
                    <MessageSquare className="w-5 h-5 text-blue-400" /> Discussion (24)
                </div>
                <div className="flex-1 p-6 overflow-y-auto space-y-4">
                    <div className="space-y-1">
                        <span className="text-xs font-bold text-gray-500">Élève 2</span>
                        <div className="bg-white/5 p-3 rounded-tr-xl rounded-b-xl text-sm border border-white/10 text-gray-300">
                            Monsieur, pouvez-vous ré-expliquer le théorème de Thales svp ?
                        </div>
                    </div>
                    <div className="space-y-1 flex flex-col items-end">
                        <span className="text-xs font-bold text-blue-400">Vous</span>
                        <div className="bg-blue-600/20 p-3 rounded-tl-xl rounded-b-xl text-sm border border-blue-500/30 text-blue-100">
                            Bien sûr, je partage mon écran blanc tout de suite.
                        </div>
                    </div>
                </div>
                <div className="p-4 border-t border-white/10 bg-black/40">
                    <div className="relative">
                        <input type="text" placeholder="Entrez un message..." className="w-full bg-white/5 border border-white/10 rounded-xl pl-4 pr-12 py-3 outline-none focus:border-blue-500 text-sm" />
                        <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-blue-500 hover:text-blue-400 transition-colors">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
                        </button>
                    </div>
                </div>
            </aside>
        </div>
    );
}
