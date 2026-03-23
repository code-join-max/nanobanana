"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "What is Nano Banana?",
    answer: "Nano Banana is an AI-powered image-editing platform built on Google DeepMind's Gemini model. It turns plain photos into studio-quality visuals in seconds—no masking, no Photoshop skills—just type what you want and Nano Banana does the heavy lifting.",
  },
  {
    question: "What is AI image model Nano Banana 2?",
    answer: "Nano Banana 2 is a breakthrough AI image model powered by Google DeepMind's Gemini 3.1 Flash Image architecture. Designed for high-volume, iterative workflows, it delivers Flash-speed image generation with unparalleled conversational editing capabilities. Key features include native multi-modal understanding, resolution support from 512px up to stunning 4K, perfect text rendering for marketing assets, and grounding with Google Search for factual accuracy.",
  },
  {
    question: "Nano Banana 2 vs Nano Banana Pro?",
    answer: "Nano Banana 2 is built for speed and iteration, utilizing the Gemini 3.1 Flash Image model for almost instant generation and conversational tweaking. Nano Banana Pro, powered by the Gemini 3 Pro Image model, is designed for the highest-fidelity outputs and complex reasoning with 'Thinking Mode' for advanced composition planning and 10-image multi-modal fusion.",
  },
  {
    question: "What makes Nano Banana Pro unique?",
    answer: "Nano Banana Pro stands out with Gemini 3 Pro Architecture for true contextual understanding, perfect text rendering in multiple languages, chain-of-thought reasoning for superior composition, 10-image multi-modal fusion, Google Search integration for factual accuracy, and studio-quality editing with natural language control.",
  },
  {
    question: "What's the editing process like?",
    answer: "1. Upload or paste an image URL. 2. Describe your change—e.g. 'replace sky with sunset, add neon sign.' 3. Nano Banana generates one high-quality result in about ~30s. 4. Refine with follow-up prompts or run again to explore alternatives. 5. Download high-res PNG/WebP instantly.",
  },
  {
    question: "What editing capabilities are available?",
    answer: "Character-consistent pose changes, background replacement & scene swaps, multi-image merging (up to 10 inputs), photo restoration & colorization, precise object edits (clothing, props, textures), and surreal or stylistic transformations for creative campaigns.",
  },
  {
    question: "Is Nano Banana suitable for professional use?",
    answer: "Yes. Wedding photographers restore 1940s images, ad agencies create billboard mock-ups, and e-commerce sellers report 18% higher conversion after Nano Banana retouching. All outputs are ≥4K, license-ready, and comply with commercial usage terms.",
  },
  {
    question: "Why choose us over alternatives?",
    answer: "Blind A/B tests show Nano Banana wins 80% of preference votes for realism and consistency. Community creatives praise its ability to keep faces, textures, and brand colors intact—even after complex composite edits—where competing editors often distort details.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-zinc-900/50 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-yellow-400 font-medium mb-4">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Everything You Need to{" "}
            <span className="gradient-text">Know</span>
          </h2>
          <p className="text-zinc-400">
            Got questions? We've got answers.
          </p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl bg-zinc-950 border border-zinc-800 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-zinc-900/50 transition-colors"
              >
                <span className="text-white font-medium pr-4">{faq.question}</span>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-yellow-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-zinc-500" />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-zinc-400 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
