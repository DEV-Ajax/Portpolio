import React from "react";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-white/5 bg-cyber-black py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className="text-xl font-bold tracking-tighter text-neon-blue">
              PORTFOLIO
            </span>
            <p className="text-gray-500 text-sm mt-2">
              Built with Next.js, Tailwind & Neon Vibes.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-400 hover:text-neon-blue transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-neon-purple transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-neon-pink transition-colors">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="mailto:contact@example.com" className="text-gray-400 hover:text-neon-green transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 text-center text-gray-600 text-xs">
          © {new Date().getFullYear()} All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};
