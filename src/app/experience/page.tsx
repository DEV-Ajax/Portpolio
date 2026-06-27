"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Calendar, MapPin, Briefcase } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Experience } from "@/lib/types";

export default function ExperiencePage() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchExperience() {
      const { data, error } = await supabase
        .from("experience")
        .select("*")
        .order("order_index", { ascending: true });

      if (data) setExperiences(data);
      setLoading(false);
    }
    fetchExperience();
  }, []);

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-4xl font-black mb-4">PROFESSIONAL <span className="text-neon-green">JOURNEY</span></h1>
          <p className="text-gray-400 max-w-xl">My career path in the tech industry, focusing on continuous learning and impactful contributions.</p>
        </motion.div>

        <motion.a
          href="#"
          download
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          className="btn-neon border-neon-green text-neon-green hover:bg-neon-green flex items-center gap-2 group"
        >
          <Download className="w-4 h-4" />
          Download Resume (PDF)
        </motion.a>
      </div>

      {loading ? (
        <div className="flex justify-center py-20 text-neon-green animate-pulse">Syncing Timeline...</div>
      ) : experiences.length === 0 ? (
        <div className="text-center py-20 text-gray-500 border border-dashed border-white/10 rounded-xl">
          No experience records found. Update via Admin Dashboard.
        </div>
      ) : (
        <div className="relative border-l border-white/5 pl-8 ml-4 space-y-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              <div className="absolute -left-[41px] top-1.5 w-4 h-4 bg-cyber-black border-2 border-neon-green rounded-full shadow-neon-green/50" />

              <div className="glass-card p-8 hover:border-neon-green/30 transition-colors">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-neon-green text-sm mt-1">
                      <Briefcase className="w-3 h-3" />
                      {exp.company}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1 text-gray-500 text-xs uppercase tracking-widest">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {exp.period}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </div>
                  </div>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
