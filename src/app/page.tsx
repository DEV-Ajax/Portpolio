"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Code2, Palette, Rocket } from "lucide-react";

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px] -z-10" />

      <section className="container mx-auto px-6 py-20 lg:py-32 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="px-4 py-1.5 rounded-full border border-neon-blue/30 bg-neon-blue/5 text-neon-blue text-xs font-medium tracking-widest uppercase mb-6 inline-block">
            Available for new opportunities
          </span>
          <h1 className="text-5xl lg:text-8xl font-black tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
            ENGINEERING <br />
            <span className="text-neon-blue">DIGITAL FUTURE</span>
          </h1>
          <p className="text-gray-400 max-w-2xl text-lg lg:text-xl mb-10 leading-relaxed">
            Software Engineer specializing in building high-performance web applications
            with a focus on smooth user experiences and cutting-edge design.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/projects" className="btn-neon flex items-center gap-2 group">
              View My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/experience" className="px-6 py-2 border border-white/10 rounded-md hover:bg-white/5 transition-colors">
              Experience
            </Link>
          </div>
        </motion.div>

        {/* Stats/Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-32 w-full max-w-5xl">
          {[
            { icon: <Code2 className="text-neon-blue" />, title: "Full Stack", desc: "Expertise in React, Next.js, and Node.js" },
            { icon: <Palette className="text-neon-purple" />, title: "UI/UX Design", desc: "Clean, modern, and interactive interfaces" },
            { icon: <Rocket className="text-neon-green" />, title: "Performance", desc: "Optimized for speed and accessibility" },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="p-8 rounded-2xl glass-card border border-white/5 hover:border-neon-blue/30 transition-colors group"
            >
              <div className="mb-4 inline-block p-3 bg-white/5 rounded-xl group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-500 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
