import React from "react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative min-h-[60vh] flex flex-col items-center justify-center bg-black text-center px-4 overflow-hidden"
    >
      {/* fade overlay to hide hero glow */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black via-black/95 to-transparent z-10"></div>

      {/* content */}
      <div className="relative z-20">
        <h2 className="text-4xl font-extrabold mb-6 text-neon animate-pulse">
          Let’s Connect 💬
        </h2>

        <p className="text-gray-300 mb-8 max-w-xl mx-auto">
          I’d love to hear from you! Whether it’s a project, collaboration, or just a hello — 
          drop a message below 👇
        </p>

        <div className="flex flex-col sm:flex-row gap-6 text-lg justify-center">
          <a
            href="mailto:sushmithavenkatesh01@gmail.com"
            className="border border-neon text-neon px-6 py-3 rounded-full hover:bg-neon hover:text-black transition"
          >
            📧 Email Me
          </a>
          <a
            href="tel:+919108244158"
            className="border border-neon text-neon px-6 py-3 rounded-full hover:bg-neon hover:text-black transition"
          >
            📞 +91 9108244158
          </a>
          <a
            href="https://linkedin.com/in/sushmithak"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-neon text-neon px-6 py-3 rounded-full hover:bg-neon hover:text-black transition"
          >
            💼 LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
