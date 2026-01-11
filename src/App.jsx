import React from "react";
import Hero from "./components/hero";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Hero />
      {/* Divider to isolate Hero glow */}
      <div className="h-16 bg-black relative z-20"></div>
      <Contact />
    </div>
  );
}

export default App;
