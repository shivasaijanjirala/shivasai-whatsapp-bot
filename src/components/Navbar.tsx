"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 6.2, duration: 0.8 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="flex items-center gap-8 px-8 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.25)]">
        <span className="text-sm font-medium tracking-[0.2em] text-[#F0F4F8]">
          SJ
        </span>

        <a
          href="#about"
          className="text-sm text-[#D9E4E0] hover:text-[#A5C8D6] transition"
        >
          About
        </a>

        <a
          href="#projects"
          className="text-sm text-[#D9E4E0] hover:text-[#A5C8D6] transition"
        >
          Work
        </a>

        <a
          href="#lab"
          className="text-sm text-[#D9E4E0] hover:text-[#A5C8D6] transition"
        >
          Lab
        </a>

        <a
          href="#contact"
          className="text-sm text-[#D9E4E0] hover:text-[#A5C8D6] transition"
        >
          Contact
        </a>
      </div>
    </motion.nav>
  );
}