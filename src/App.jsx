import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="text-white min-h-screen font-sans selection:bg-purple-700 selection:text-white relative overflow-hidden">
      {/* Mesh Gradient Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(109,40,217,0.25),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(124,58,237,0.25),transparent_40%),radial-gradient(circle_at_center,rgba(168,85,247,0.2),transparent_50%)] animate-gradient"></div>
      </div>

      {/* Floating Blobs */}
      <div className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-[10vh] left-[5vw] w-96 h-96 bg-purple-800/30 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-[30vh] right-[15vw] w-96 h-96 bg-purple-800/30 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[20vh] left-[25vw] w-96 h-96 bg-purple-800/30 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        <div className="absolute top-[50vh] left-[40vw] w-72 h-72 bg-purple-800/25 rounded-full blur-3xl animate-blob animation-delay-6000"></div>
        <div className="absolute bottom-[10vh] right-[5vw] w-80 h-80 bg-purple-800/25 rounded-full blur-3xl animate-blob animation-delay-8000"></div>
        <div className="absolute top-[70vh] left-[70vw] w-80 h-80 bg-purple-800/25 rounded-full blur-3xl animate-blob animation-delay-10000"></div>
        <div className="absolute bottom-[30vh] right-[30vw] w-72 h-72 bg-purple-800/25 rounded-full blur-3xl animate-blob animation-delay-12000"></div>
      </div>

      {/* Foreground */}
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
