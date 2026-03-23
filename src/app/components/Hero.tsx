"use client";

import { ArrowRight, Sparkles, Zap, Image } from "lucide-react";
import ImageUpload from "./ImageUpload";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-zinc-950">
        <div className="absolute inset-0 banana-pattern opacity-30" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-yellow-400/5 to-transparent rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-400/10 border border-yellow-400/20 mb-8">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-yellow-400 font-medium">
              Powered by Google&apos;s Gemini 3.1 Flash
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Experience the Future of{" "}
            <span className="gradient-text">AI Image Editing</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-8">
            The most powerful AI image model in the world today. 
            Plus Nano Banana Pro, Veo 3.1 and more — all models in one platform.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="group flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-zinc-950 font-semibold text-lg hover:from-yellow-300 hover:to-amber-400 transition-all shadow-lg shadow-yellow-400/25">
              <Zap className="w-5 h-5" />
              Start Creating Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="flex items-center gap-2 px-8 py-4 rounded-xl bg-zinc-900 border border-zinc-700 text-white font-semibold text-lg hover:bg-zinc-800 hover:border-zinc-600 transition-all">
              <Image className="w-5 h-5" />
              View Examples
            </button>
          </div>

          {/* Image Upload Demo */}
          <div className="relative">
            <p className="text-zinc-500 text-sm mb-4">Try it now — no signup required 🍌</p>
            <ImageUpload />
            
            {/* Decorative elements */}
            <div className="absolute -top-8 -left-8 text-4xl animate-float">
              🍌
            </div>
            <div className="absolute -bottom-4 -right-8 text-3xl animate-float" style={{ animationDelay: "0.5s" }}>
              🍌
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-zinc-800">
          {[
            { value: "10M+", label: "Images Generated" },
            { value: "50K+", label: "Active Creators" },
            { value: "4K", label: "Max Resolution" },
            { value: "30s", label: "Avg. Generation" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-2xl sm:text-3xl font-bold gradient-text">{stat.value}</p>
              <p className="text-sm text-zinc-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
