import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#0f172a] text-white pt-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Side: Image (Mobile pe top pe aayegi) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="w-64 h-64 md:w-80 md:h-80 relative"
        >
          {/* Decorative Circle behind image */}
          <div className="absolute inset-0 bg-blue-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
          
          <img 
            src="anand.jpeg" // Apni image yahan daalein
            alt="Profile"
            className="rounded-full border-4 border-blue-500 object-cover w-full h-full relative z-10 shadow-2xl"
          />
        </motion.div>

        {/* Right Side: Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left flex-1"
        >
          <h2 className="text-blue-400 font-mono mb-2 text-lg">Hi, my name is</h2>
          <h1 className="text-4xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            Your Name
          </h1>
          <h3 className="text-2xl md:text-4xl font-semibold text-gray-400 mb-6">
            I build things for the web.
          </h3>
          <p className="text-gray-400 max-w-xl mb-8 leading-relaxed">
            I am a Full Stack Developer specializing in the MERN stack. 
            Currently, I'm focused on building interactive and user-friendly web applications.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold transition-all transform hover:-translate-y-1 shadow-lg">
              Check My Projects
            </button>
            <a 
              href="/resume.pdf" 
              download 
              className="border border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white px-8 py-3 rounded-lg font-bold transition-all transform hover:-translate-y-1 text-center"
            >
              Get Resume
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;