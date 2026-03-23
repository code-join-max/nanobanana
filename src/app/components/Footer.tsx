"use client";

import { Banana, Github, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 bg-zinc-950 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center">
              <Banana className="w-6 h-6 text-zinc-950" />
            </div>
            <div>
              <span className="text-xl font-bold text-white">Nano Banana</span>
              <span className="ml-2 text-xs bg-yellow-400/20 text-yellow-400 px-2 py-0.5 rounded-full">Pro</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-zinc-400 hover:text-yellow-400 transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-zinc-400 hover:text-yellow-400 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-zinc-400 hover:text-yellow-400 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
          
          <p className="text-zinc-500 text-sm">
            © 2025 Nano Banana. All rights reserved. 🍌
          </p>
        </div>
        
        <div className="mt-8 pt-8 border-t border-zinc-800 text-center">
          <p className="text-zinc-600 text-xs">
            Powered by Google's Gemini 3.1 Flash • Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
