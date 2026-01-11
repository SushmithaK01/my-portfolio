import React from 'react';

export default function Hero() { 
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ backgroundImage: "url('/bg.svg')" }} 
      ></div>

      {/* Overlay for smooth fade to black (fixes green bleed and blocky patches) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/85 to-black backdrop-blur-[1px]"></div>

      {/* Subtle neon glow effect */}
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{ background: 'radial-gradient(circle at 30% 30%, rgba(0,255,153,0.08), transparent 20%)' }} 
      ></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h1 
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-3" 
          style={{ textShadow: '0 0 10px rgba(0,255,153,0.45), 0 6px 30px rgba(0,0,0,0.6)' }}
        >
          Hi, I'm <span style={{ color: '#00ff99' }}>Sushmitha K</span>
        </h1>

        <p 
          className="text-md sm:text-lg md:text-xl text-white/90 mb-6" 
          style={{ textShadow:'0 0 6px rgba(0,0,0,0.6)' }}
        >
          Frontend Developer | React | Node.js
        </p>

        <div className="flex items-center justify-center gap-4">
          <a 
            href="https://github.com/sushmithak" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-emerald-400 to-green-500 text-black font-semibold px-6 py-3 rounded-full shadow-lg transform transition hover:scale-105 animate-[neon-pulse_3s_infinite]"
          >
            🚀 View My Work
          </a>

          <a 
            href="#contact" 
            className="inline-block border border-white/20 text-white px-5 py-3 rounded-full hover:bg-white/5 transition"
          >
            ✉️ Contact
          </a>
        </div>
      </div>
    </section>
  );
}
