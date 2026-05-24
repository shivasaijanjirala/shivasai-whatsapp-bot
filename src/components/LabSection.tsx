"use client";

import { motion } from "framer-motion";
import { Cpu, Workflow, Sparkles } from "lucide-react";

const labs = [
  {
    icon: Cpu,
    title: "AI Systems",
    desc: "Building intelligent solutions using AI integrations and scalable automation systems.",
  },
  {
    icon: Workflow,
    title: "Automation Workflows",
    desc: "Creating smart systems that eliminate repetitive work and improve execution speed.",
  },
  {
    icon: Sparkles,
    title: "Experimental Products",
    desc: "Exploring futuristic digital product concepts and interactive modern interfaces.",
  },
];

export default function LabSection() {
  return (
    <section id="lab" className="min-h-screen bg-[#1B2631] px-20 py-28">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-sm tracking-[0.35em] text-[#A5C8D6]">
            EXPERIMENTS
          </p>

          <h2 className="mt-6 text-6xl font-semibold text-[#F0F4F8]">
            AI Lab
          </h2>
        </motion.div>

        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {labs.map((lab, index) => {
            const Icon = lab.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.2,
                }}
                viewport={{ once: true }}
                className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-[#A5C8D6]/40 hover:scale-[1.02] transition-all duration-500"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#A5C8D6]/15 flex items-center justify-center mb-8">
                  <Icon className="text-[#A5C8D6]" size={28} />
                </div>

                <h3 className="text-2xl font-semibold text-[#F0F4F8]">
                  {lab.title}
                </h3>

                <p className="mt-5 text-[#D9E4E0]/80 leading-relaxed">
                  {lab.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}