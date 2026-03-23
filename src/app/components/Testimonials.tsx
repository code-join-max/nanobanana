"use client";

import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Alex Chen",
    role: "Creative Director",
    content: "The speed of Nano Banana 2 is game-changing. We can iterate on ad creatives at Flash-speed and export them directly in production-ready 4K resolution. It's cut our campaign preparation time in half.",
    rating: 5,
  },
  {
    name: "Sarah Jenkins",
    role: "Content Marketer",
    content: "Nano Banana 2 finally solves the text-in-image problem. I use it to generate marketing posters and detailed infographics with perfectly legible text and grounded, accurate visuals.",
    rating: 5,
  },
  {
    name: "David Ruiz",
    role: "UI/UX Designer",
    content: "The conversational editing feature feels like having a real design assistant. I can upload a rough sketch and continually refine it with simple text prompts until the layout is exactly what I envisioned.",
    rating: 5,
  },
  {
    name: "Emily Park",
    role: "Interior Designer",
    content: "Using Nano Banana I redesigned an entire living-room from one photo—changed wall colors, moved shelves, even swapped the carpet—in one prompt. What took hours in Photoshop now takes minutes.",
    rating: 5,
  },
  {
    name: "Carlos Méndez",
    role: "Wedding Photographer",
    content: "The photo-restoration tools brought a 1945 wedding picture back to life. Clients cried when they saw the colors and detail. No other AI editor kept the couple's faces so consistent.",
    rating: 5,
  },
  {
    name: "Aisha Rahman",
    role: "E-commerce Seller",
    content: "I merged three product shots into a single lifestyle scene with Nano Banana Pro. Shadows, lighting, perspective—all perfect. Conversion rate went up 18% overnight.",
    rating: 5,
  },
  {
    name: "Kenji Sato",
    role: "Indie Game Artist",
    content: "Character consistency is everything. Nano Banana Pro let me generate eight in-game poses while keeping my hero's outfit 100% intact. Unreal what it can achieve.",
    rating: 5,
  },
  {
    name: "Sofia Rossi",
    role: "Content Creator",
    content: "Speed matters in content creation. Nano Banana gives me polished thumbnails in seconds, so I can publish faster than competitors who still tweak images manually.",
    rating: 5,
  },
  {
    name: "Liam O'Connor",
    role: "Creative Director",
    content: "We A/B-tested five AI models; Nano Banana Pro won 80% of blind preference tests for realism and brand consistency. Clients now request it by name.",
    rating: 5,
  },
  {
    name: "Marcus Thompson",
    role: "Digital Marketing Expert",
    content: "Nano Banana Pro completely changed our workflow. We create billboard-quality ads in minutes, not days. The text rendering and brand consistency beats every competitor.",
    rating: 5,
  },
  {
    name: "Luna Chen",
    role: "Freelance Illustrator",
    content: "I was skeptical until I tried it for style transfers. It captures my artistic vision instantly—no more explaining complex edits to clients. They see exactly what I mean.",
    rating: 5,
  },
  {
    name: "David Kim",
    role: "Real Estate Agent",
    content: "Virtual staging is a game-changer. I upload empty rooms and get fully furnished spaces that sell houses 40% faster. Clients can't tell it's AI-generated.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 banana-pattern opacity-30" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <p className="text-yellow-400 font-medium mb-4">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            What Our{" "}
            <span className="gradient-text">Creators</span>{" "}
            Are Saying
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Join thousands of creators using Nano Banana to bring their creative visions to life.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-yellow-400/30 transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <div className="relative mb-4">
                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-yellow-400/20" />
                <p className="text-zinc-300 text-sm leading-relaxed pl-4">
                  {testimonial.content}
                </p>
              </div>
              
              <div className="flex items-center gap-3 pt-4 border-t border-zinc-800">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center text-zinc-950 font-semibold text-sm">
                  {testimonial.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="text-white font-medium text-sm">{testimonial.name}</p>
                  <p className="text-zinc-500 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
