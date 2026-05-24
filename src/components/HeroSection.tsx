"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  const smooth = [0.22, 1, 0.36, 1];

  return (
    <section className="min-h-screen bg-[#1B2631] px-20 flex items-center justify-between overflow-hidden relative">
      {/* subtle background glow */}
      <div className="absolute top-20 right-40 w-96 h-96 bg-[#A5C8D6]/10 blur-3xl rounded-full" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-[#3F4E4F]/20 blur-3xl rounded-full" />

      {/* LEFT */}
      <div className="max-w-2xl relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 7.2, duration: 0.8 }}
          className="text-sm tracking-[0.35em] text-[#A5C8D6]"
        >
          SHIVASAI JANJIRALA
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 7.5, duration: 1, ease: smooth }}
          className="mt-6 text-7xl leading-tight font-semibold text-[#F0F4F8]"
        >
          Building Intelligent
          <span className="block text-[#A5C8D6]">
            Digital Systems
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 7.9, duration: 1 }}
          className="mt-8 text-xl text-[#D9E4E0]/90 leading-relaxed max-w-xl"
        >
          AI • Automation • Product Builder creating scalable digital products,
          intelligent workflows, and premium modern experiences.
        </motion.p>

        {/* buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 8.2, duration: 0.8 }}
          className="mt-10 flex gap-5"
        >
          <button className="px-8 py-4 rounded-2xl bg-[#A5C8D6] text-[#1B2631] font-medium hover:scale-105 transition-all">
            Explore Work
          </button>

          <button className="px-8 py-4 rounded-2xl border border-white/15 text-[#F0F4F8] backdrop-blur-md hover:bg-white/5 transition-all">
            Connect
          </button>
        </motion.div>
      </div>

      {/* RIGHT DOSSIER */}
      <motion.div
        initial={{
          x: 900,
          y: -200,
          rotate: 10,
          scale: 0.75,
        }}
        animate={{
          x: 0,
          y: 0,
          rotate: 0,
          scale: 1,
        }}
        transition={{
          delay: 2.2,
          duration: 2,
          ease: smooth,
        }}
        className="relative w-[640px] h-[420px] z-10"
        style={{ perspective: "2200px" }}
      >
        {/* base */}
        <div className="absolute inset-0 rounded-[32px] bg-[#F0F4F8] border border-white/30 shadow-[0_20px_80px_rgba(0,0,0,0.35)]" />

        {/* opening flap */}
        <motion.div
          initial={{
            rotateY: 0,
            opacity: 1,
          }}
          animate={{
            rotateY: -180,
            opacity: 0,
          }}
          transition={{
            delay: 4.3,
            duration: 1.3,
            ease: smooth,
          }}
          className="absolute left-0 top-0 h-full w-1/2 rounded-l-[32px] bg-[#D9E4E0]"
          style={{
            transformOrigin: "left center",
            transformStyle: "preserve-3d",
          }}
        />

        {/* content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 5.2,
            duration: 1,
            ease: smooth,
          }}
          className="absolute inset-0 flex"
        >
          {/* text side */}
          <div className="w-1/2 flex flex-col justify-center px-10">
            <p className="text-xs tracking-[0.35em] text-[#3F4E4F]">
              PROFILE DOSSIER
            </p>

            <h2 className="mt-6 text-3xl font-semibold text-[#1B2631] leading-tight">
              SHIVASAI
              <span className="block">JANJIRALA</span>
            </h2>

            <p className="mt-6 text-sm text-[#3F4E4F] leading-relaxed">
              Building intelligent automation systems, scalable products, and
              modern digital experiences.
            </p>
          </div>

          {/* image side */}
          <div className="w-1/2 flex items-center justify-center">
            <div className="relative w-56 h-72 rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/profile.png"
                alt="Shivasai"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}