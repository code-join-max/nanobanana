"use client";

import { Wand2, Palette, Combine, History } from "lucide-react";

const useCases = [
  {
    icon: Wand2,
    title: "Virtual Makeup Try-On",
    description: "Transform portraits with realistic makeup application. Try different lipstick colors, eyeshadow styles, and beauty looks instantly without physical application.",
    color: "from-pink-500/20 to-rose-500/20",
    iconColor: "text-pink-400",
  },
  {
    icon: Palette,
    title: "Photo to Doll",
    description: "Convert real photos into charming doll-like illustrations. Transform portraits into cute anime-style or figurine-style artwork with preserved facial features.",
    color: "from-purple-500/20 to-violet-500/20",
    iconColor: "text-purple-400",
  },
  {
    icon: Combine,
    title: "AI Image Composition",
    description: "Seamlessly blend multiple elements into cohesive scenes. Combine objects, people, and backgrounds while maintaining realistic lighting and perspective.",
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400",
  },
  {
    icon: History,
    title: "Photo Restoration",
    description: "Bring old, damaged photos back to life. Remove scratches, restore faded colors, and enhance historical images with AI-powered restoration technology.",
    color: "from-amber-500/20 to-yellow-500/20",
    iconColor: "text-amber-400",
  },
];

export default function UseCases() {
  return (
    <section id="use-cases" className="py-24 bg-zinc-900/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-yellow-400 font-medium mb-4">Application Scenarios</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Endless Possibilities with{" "}
            <span className="gradient-text">AI Image Transformation</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Discover how Nano Banana transforms your creative workflow across diverse use cases, 
            from beauty enhancement to artistic creation.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-zinc-700 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${useCase.color} flex items-center justify-center mb-6`}>
                <useCase.icon className={`w-7 h-7 ${useCase.iconColor}`} />
              </div>
              
              <h3 className="text-xl font-semibold text-white mb-3">
                {useCase.title}
              </h3>
              
              <p className="text-zinc-400 leading-relaxed">
                {useCase.description}
              </p>
              
              {/* Hover effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-yellow-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
