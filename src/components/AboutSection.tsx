"use client";

export default function AboutSection() {
  return (
    <section className="min-h-screen px-20 py-24 bg-[#111C24]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div>
          <p className="text-sm tracking-[0.3em] text-[#A5C8D6]">
            ABOUT
          </p>

          <h2 className="mt-6 text-5xl font-semibold leading-tight">
            Focused on Systems,
            <span className="block text-[#A5C8D6]">
              Products & Intelligent Execution
            </span>
          </h2>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl">
          <p className="text-lg leading-relaxed text-[#D9E4E0]">
            I build modern digital products with a focus on automation,
            intelligent workflows, and seamless user experiences.
          </p>

          <p className="mt-6 text-lg leading-relaxed text-[#D9E4E0]/80">
            My approach combines engineering, product thinking, and AI
            capabilities to create scalable, future-ready systems.
          </p>
        </div>
      </div>
    </section>
  );
}