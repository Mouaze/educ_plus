import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { LayoutDashboard, Plus, Video, FileText, Trash2 } from "lucide-react";
import LogoutButton from "@/components/auth/LogoutButton";
import { revalidatePath } from "next/cache";

// Server action intégrée pour la démo God-Tier Autonome
async function addResource(formData: FormData) {
    "use server";
    const session = await auth();
    if (!session?.user || session.user.role !== "TEACHER") return;

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const price = parseFloat(formData.get("price") as string) || 0;
    const category = formData.get("category") as string; // VIDEO ou PDF
    const subject = formData.get("subject") as string;

    if (!title || !category || !subject) return;

    await prisma.resource.create({
        data: {
            title,
            description,
            price,
            category,
            subject,
            fileUrl: "#", // Dans un projet réel, uploader d'abord sur AWS S3
            authorId: session.user.id,
        }
    });

    revalidatePath("/dashboard/teacher/resources");
}

export default async function TeacherResourcesPage() {
    const session = await auth();

    if (!session?.user || session.user.role !== "TEACHER") {
        redirect("/dashboard");
    }

    const myResources = await prisma.resource.findMany({
        where: { authorId: session.user.id },
        orderBy: { createdAt: "desc" }
    });

    return (
        <div className="min-h-screen bg-black text-white flex">
            {/* Sidebar Professeur */}
            <aside className="w-64 border-r border-white/10 glass hidden md:flex flex-col p-6">
                <div className="mb-10 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold">e+</div>
                    <span className="text-xl font-bold tracking-tight">Espace Prof</span>
                </div>
                <nav className="flex-1 space-y-2">
                    <a href="/dashboard" className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl font-medium transition-all">
                        <LayoutDashboard className="w-5 h-5" /> Tableau de bord
                    </a>
                    <a href="/dashboard/teacher/resources" className="flex items-center gap-3 px-4 py-3 bg-purple-500/10 text-purple-400 rounded-xl font-medium border border-purple-500/20 transition-all">
                        <Video className="w-5 h-5" /> Mes Formations
                    </a>
                </nav>
                <LogoutButton />
            </aside>

            <main className="flex-1 p-8 md:p-12 overflow-y-auto w-full">
                <header className="mb-10 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                            Gestion de mes Ressources
                        </h1>
                        <p className="text-gray-400 text-sm">Publiez vos cours vidéos et vos fascicules pour vos élèves.</p>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Formulaire d'ajout rapide */}
                    <div className="glass p-6 rounded-2xl border border-white/10 h-max">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Plus className="text-purple-400" /> Nouvelle Ressource
                        </h3>
                        <form action={addResource} className="space-y-4">
                            <div>
                                <label className="text-sm text-gray-400 mb-1 block">Titre du cours</label>
                                <input type="text" name="title" required className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-purple-500" />
                            </div>
                            <div>
                                <label className="text-sm text-gray-400 mb-1 block">Description détaillée</label>
                                <textarea name="description" rows={3} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-purple-500 resize-none"></textarea>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="text-sm text-gray-400 mb-1 block">Type</label>
                                    <select name="category" className="w-full bg-[#111] border border-white/10 rounded-lg px-3 py-2 outline-none">
                                        <option value="COURS_VIDEO">Vidéo HD</option>
                                        <option value="PDF">Document PDF</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-sm text-gray-400 mb-1 block">Matière</label>
                                    <input type="text" name="subject" placeholder="Ex: Maths" required className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-purple-500" />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm text-gray-400 mb-1 block">Prix (en FCFA, 0 si gratuit)</label>
                                <input type="number" name="price" defaultValue={0} min={0} className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-purple-500" />
                            </div>

                            {/* Fausse zone d'upload God-Tier visuelle */}
                            <div className="border-2 border-dashed border-white/20 rounded-xl p-6 flex flex-col items-center justify-center bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                                <FileText className="w-8 h-8 text-gray-400 group-hover:text-purple-400 transition-colors mb-2" />
                                <span className="text-sm text-gray-400 font-medium">Glisser la vidéo ou le PDF ici</span>
                            </div>

                            <button type="submit" className="w-full py-3 bg-purple-600 hover:bg-purple-500 rounded-xl font-bold transition-all mt-4">
                                Publier la ressource
                            </button>
                        </form>
                    </div>

                    {/* Liste des ressources existantes */}
                    <div className="lg:col-span-2 space-y-4">
                        {myResources.length === 0 ? (
                            <div className="glass p-10 rounded-2xl text-center flex flex-col items-center justify-center h-48">
                                <p className="text-gray-400">Vous n'avez publié aucune ressource.</p>
                            </div>
                        ) : (
                            myResources.map((res: any) => (
                                <div key={res.id} className="glass p-5 rounded-2xl border border-white/10 flex items-center justify-between group hover:border-purple-500/30 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center">
                                            {res.category === "COURS_VIDEO" ? <Video className="text-purple-400" /> : <FileText className="text-purple-400" />}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg">{res.title}</h4>
                                            <span className="text-xs px-2 py-0.5 bg-white/10 rounded-full font-medium text-gray-300">{res.subject}</span>
                                            <span className="text-xs text-gray-500 ml-2">{new Date(res.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <span className="font-bold text-purple-400">{res.price === 0 ? 'Gratuit' : `${res.price} FCFA`}</span>
                                        <button className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all">
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
