"use client";

import { Sparkles, Zap, Image, Type, Layers, Search, Shield } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Breakthrough Text Rendering",
    description: "Generate images with perfect, legible text in multiple languages—ideal for posters, logos, and UI mockups.",
  },
  {
    icon: Layers,
    title: "Multi-Image Editing",
    description: "Seamlessly blend and edit up to 10 reference images with intelligent fusion technology.",
  },
  {
    icon: Image,
    title: "Professional 4K Output",
    description: "Native high-resolution output for print-quality, commercial-grade results.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Powered by Google's Gemini Flash for near-instant generation and conversational editing.",
  },
  {
    icon: Search,
    title: "Web Search Grounding",
    description: "Real-world knowledge integration for factual accuracy and up-to-date information.",
  },
  {
    icon: Shield,
    title: "SynthID Watermarking",
    description: "Comprehensive safety measures including AI authenticity verification and content filtering.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 banana-pattern opacity-50" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <p className="text-yellow-400 font-medium mb-4">Core Features</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Why Choose{" "}
            <span className="gradient-text">Nano Banana</span>?
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Powered by Google's Gemini Flash Image model, Nano Banana breakthrough AI technology 
            redefines creative possibilities through intelligent multimodal image transformation.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-yellow-400/50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400/20 to-amber-500/20 flex items-center justify-center mb-4 group-hover:from-yellow-400/30 group-hover:to-amber-500/30 transition-colors">
                <feature.icon className="w-6 h-6 text-yellow-400" />
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-2">
                {feature.title}
              </h3>
              
              <p className="text-zinc-400 text-sm leading-relaxed">
                {feature.description}
              </p>
              
              {/* Decorative corner */}
              <div className="absolute top-4 right-4 text-yellow-400/10 text-xl">
                🍌
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
