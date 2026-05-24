"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Student Communication Platform",
    desc: "A centralized platform connecting students, faculty, and management with results, notices, schedules, and academic resources.",
  },
  {
    title: "AI Automation Systems",
    desc: "Intelligent workflow automations designed to reduce repetitive tasks and improve execution speed.",
  },
  {
    title: "Digital Product Concepts",
    desc: "Modern product experiments focused on scalable user experiences, automation, and intelligent interfaces.",
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-[#16202A] px-20 py-28"
    >
      <div className="max-w-7xl mx-auto">
        {/* heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-sm tracking-[0.35em] text-[#A5C8D6]">
            FEATURED WORK
          </p>

          <h2 className="mt-6 text-6xl font-semibold text-[#F0F4F8]">
            Selected Projects
          </h2>
        </motion.div>

        {/* cards */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="group rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 hover:border-[#A5C8D6]/40 hover:-translate-y-2 transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#A5C8D6]/15 flex items-center justify-center mb-8">
                <ArrowUpRight className="text-[#A5C8D6]" size={22} />
              </div>

              <h3 className="text-2xl font-semibold text-[#F0F4F8]">
                {project.title}
              </h3>

              <p className="mt-5 text-[#D9E4E0]/80 leading-relaxed">
                {project.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}