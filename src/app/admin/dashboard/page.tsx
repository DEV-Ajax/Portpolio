"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Edit, LogOut, Code, Briefcase, X, Save } from "lucide-react";
import { Project, Experience } from "@/lib/types";

export default function AdminDashboard() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"projects" | "experience">("projects");
  const [items, setItems] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.push("/admin");
      } else {
        setSession(session);
        fetchData(activeTab);
      }
      setLoading(false);
    });
  }, [router, activeTab]);

  const fetchData = async (tab: string) => {
    const { data } = await supabase
      .from(tab)
      .select("*")
      .order("order_index", { ascending: true });
    if (data) setItems(data);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this entry?")) return;
    const { error } = await supabase.from(activeTab).delete().eq("id", id);
    if (!error) fetchData(activeTab);
  };

  const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: any = Object.fromEntries(formData.entries());

    // Ensure numeric types
    if (data.order_index) data.order_index = parseInt(data.order_index, 10);

    if (activeTab === 'projects') {
      data.tech_stack = data.tech_stack ? data.tech_stack.split(',').map((s: string) => s.trim()) : [];
    }

    if (editingItem) {
      const { error } = await supabase.from(activeTab).update(data).eq("id", editingItem.id);
      if (error) alert(error.message);
    } else {
      const { error } = await supabase.from(activeTab).insert([data]);
      if (error) alert(error.message);
    }

    setIsModalOpen(false);
    setEditingItem(null);
    fetchData(activeTab);
  };

  if (loading) return <div className="flex justify-center items-center h-[50vh] text-neon-blue">Scanning credentials...</div>;

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="flex flex-wrap justify-between items-center gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-black">COMMAND <span className="text-neon-blue">CENTER</span></h1>
          <p className="text-gray-500 text-sm mt-1">Logged in as {session?.user?.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="px-4 py-2 text-sm border border-red-500/50 text-red-500 rounded hover:bg-red-500 hover:text-white transition-all flex items-center gap-2"
        >
          <LogOut className="w-4 h-4" />
          Disconnect
        </button>
      </div>

      <div className="grid lg:grid-cols-[250px_1fr] gap-12">
        <aside className="space-y-2">
          <button
            onClick={() => setActiveTab("projects")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'projects' ? 'bg-neon-blue/10 text-neon-blue border border-neon-blue/20' : 'text-gray-400 hover:bg-white/5'}`}
          >
            <Code className="w-4 h-4" />
            Projects
          </button>
          <button
            onClick={() => setActiveTab("experience")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${activeTab === 'experience' ? 'bg-neon-green/10 text-neon-green border border-neon-green/20' : 'text-gray-400 hover:bg-white/5'}`}
          >
            <Briefcase className="w-4 h-4" />
            Experience
          </button>
        </aside>

        <main>
          <div className="glass-card p-8 border-white/5">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold capitalize">{activeTab}</h2>
              <button
                onClick={() => { setEditingItem(null); setIsModalOpen(true); }}
                className={`btn-neon ${activeTab === 'experience' ? 'border-neon-green text-neon-green hover:bg-neon-green' : ''} text-sm flex items-center gap-2`}
              >
                <Plus className="w-4 h-4" />
                Add New
              </button>
            </div>

            <div className="space-y-4">
              {items.length === 0 && <p className="text-gray-500 italic text-sm">No items found.</p>}
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5 hover:border-white/10 transition-colors">
                  <div>
                    <h4 className="font-medium">{item.title || item.role}</h4>
                    <p className="text-xs text-gray-500">{item.company || item.description?.substring(0, 50) + "..."}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setEditingItem(item); setIsModalOpen(true); }}
                      className="p-2 hover:text-neon-blue transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-2xl glass-card p-8 border-white/10"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">{editingItem ? "Edit" : "Add"} {activeTab === 'projects' ? "Project" : "Experience"}</h3>
                <button onClick={() => setIsModalOpen(false)}><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                {activeTab === 'projects' ? (
                  <>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs uppercase text-gray-500">Title</label>
                        <input name="title" defaultValue={editingItem?.title} className="w-full bg-cyber-dark border border-white/10 rounded px-4 py-2 mt-1" required />
                      </div>
                      <div>
                        <label className="text-xs uppercase text-gray-500">Tech Stack (comma separated)</label>
                        <input name="tech_stack" defaultValue={editingItem?.tech_stack?.join(', ')} className="w-full bg-cyber-dark border border-white/10 rounded px-4 py-2 mt-1" placeholder="React, Next.js, etc" />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs uppercase text-gray-500">Description</label>
                      <textarea name="description" defaultValue={editingItem?.description} className="w-full bg-cyber-dark border border-white/10 rounded px-4 py-2 mt-1 h-24" />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs uppercase text-gray-500">Image URL</label>
                        <input name="image_url" defaultValue={editingItem?.image_url} className="w-full bg-cyber-dark border border-white/10 rounded px-4 py-2 mt-1" />
                      </div>
                      <div>
                        <label className="text-xs uppercase text-gray-500">Github URL</label>
                        <input name="github_url" defaultValue={editingItem?.github_url} className="w-full bg-cyber-dark border border-white/10 rounded px-4 py-2 mt-1" />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs uppercase text-gray-500">Display Order (Higher = Later)</label>
                      <input type="number" name="order_index" defaultValue={editingItem?.order_index || 0} className="w-full bg-cyber-dark border border-white/10 rounded px-4 py-2 mt-1" />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs uppercase text-gray-500">Role</label>
                        <input name="role" defaultValue={editingItem?.role} className="w-full bg-cyber-dark border border-white/10 rounded px-4 py-2 mt-1" required />
                      </div>
                      <div>
                        <label className="text-xs uppercase text-gray-500">Company</label>
                        <input name="company" defaultValue={editingItem?.company} className="w-full bg-cyber-dark border border-white/10 rounded px-4 py-2 mt-1" required />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs uppercase text-gray-500">Location</label>
                        <input name="location" defaultValue={editingItem?.location} className="w-full bg-cyber-dark border border-white/10 rounded px-4 py-2 mt-1" />
                      </div>
                      <div>
                        <label className="text-xs uppercase text-gray-500">Period</label>
                        <input name="period" defaultValue={editingItem?.period} className="w-full bg-cyber-dark border border-white/10 rounded px-4 py-2 mt-1" placeholder="2022 - Present" />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs uppercase text-gray-500">Description</label>
                      <textarea name="description" defaultValue={editingItem?.description} className="w-full bg-cyber-dark border border-white/10 rounded px-4 py-2 mt-1 h-24" />
                    </div>
                    <div>
                      <label className="text-xs uppercase text-gray-500">Display Order (Higher = Later)</label>
                      <input type="number" name="order_index" defaultValue={editingItem?.order_index || 0} className="w-full bg-cyber-dark border border-white/10 rounded px-4 py-2 mt-1" />
                    </div>
                  </>
                )}
                <div className="flex gap-4 mt-8">
                   <button type="submit" className="flex-grow btn-neon flex items-center justify-center gap-2">
                     <Save className="w-4 h-4" />
                     {editingItem ? "Update" : "Save"} Entry
                   </button>
                   <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2 border border-white/10 rounded hover:bg-white/5">Cancel</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
