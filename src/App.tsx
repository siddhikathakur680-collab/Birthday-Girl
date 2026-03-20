/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  Heart, 
  Camera, 
  MessageCircle, 
  Sparkles, 
  ChevronDown
} from 'lucide-react';

// --- Types & Constants ---
const FRIEND_NAME = "SRUJANA "; // Easily swap this
const PRIMARY_COLOR = "from-pink-400 via-purple-500 to-indigo-600";

const MEMORIES = [
  { id: 1, url: "https://image2url.com/r2/default/images/1773997648314-701728c4-0356-4667-99f8-6284bdc6e426.jpeg",},
  { id: 2, url: "https://image2url.com/r2/default/images/1773997697659-c84b7140-7388-4242-bcba-5dbf8330c8e4.jpeg",},
  { id: 3, url: "https://image2url.com/r2/default/images/1773997757312-1b23dacf-eb09-461e-b5b1-a11fcb5b2104.jpeg",},
  { id: 4, url: "https://image2url.com/r2/default/images/1773997792055-dd0fe8fc-5dff-472b-ac4d-079e7d7765a2.jpeg",},
];

const MESSAGES = [
  {
    id: 1,
    from: "Siddhika",
    text: "Happy Birthday to the most amazing person I know! May your day be filled with as much joy as you bring to everyone around you.",
    date: "March 21, 2026"
  },
  {
    id: 2,
    from: "Shravya",
    text: "Another year older, another year wiser (hopefully!). Wishing you a day of relaxation and celebration. You deserve it!",
    date: "March 21, 2026"
  },
  {
    id: 3,
    from: "Sai Priya",
    text: "To my best friend: thank you for always being there. Here's to many more years of adventures together. Love you!",
    date: "March 21, 2026"
  }
];

// --- Components ---

const FloatingBalloons = () => {
  const balloons = Array.from({ length: 15 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {balloons.map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "110vh", x: `${Math.random() * 100}vw`, opacity: 0.6 }}
          animate={{ 
            y: "-10vh",
            x: `${(Math.random() * 100) + (Math.sin(i) * 10)}vw`,
            rotate: [0, 10, -10, 0]
          }}
          transition={{ 
            duration: 15 + Math.random() * 10, 
            repeat: Infinity, 
            delay: Math.random() * 10,
            ease: "linear"
          }}
          className="absolute"
        >
          <div 
            className="w-12 h-16 rounded-full opacity-40 blur-sm"
            style={{ 
              backgroundColor: i % 3 === 0 ? '#f472b6' : i % 3 === 1 ? '#a855f7' : '#fbbf24',
              boxShadow: '0 0 20px rgba(255,255,255,0.2)'
            }}
          />
          <div className="w-0.5 h-12 bg-white/20 mx-auto" />
        </motion.div>
      ))}
    </div>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleCelebrate = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-pink-500 selection:text-white overflow-x-hidden">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 to-purple-500 z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${PRIMARY_COLOR} opacity-20`} />
        <FloatingBalloons />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="mb-6 inline-block"
          >
            <Sparkles className="text-yellow-400 w-12 h-12 mb-2 mx-auto" />
          </motion.div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-pink-200 to-purple-200">
            Happy Birthday, <br />
            <span className="text-pink-400">{FRIEND_NAME}!</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto mb-10 font-light">
            Wishing you a day filled with laughter, love, and all the things that make you smile.
          </p>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(236, 72, 153, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCelebrate}
            className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg flex items-center gap-2 mx-auto group transition-all"
          >
            Click to Celebrate
            <Heart className="group-hover:fill-pink-500 group-hover:text-pink-500 transition-colors" />
          </motion.button>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-50"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <Camera className="text-pink-400" size={32} />
          <h2 className="text-4xl font-bold tracking-tight">Our Best Memories</h2>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {MEMORIES.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group overflow-hidden rounded-2xl bg-white/5 border border-white/10"
            >
              <img 
                src={memory.url} 
                alt="Birthday Memory"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <p className="text-white/60 text-sm">Captured with love</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Personalized Messages Section */}
      <section className="py-24 bg-white/5 border-y border-white/10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-4 mb-16 justify-center">
            <MessageCircle className="text-purple-400" size={32} />
            <h2 className="text-4xl font-bold tracking-tight">Heartfelt Messages</h2>
          </div>

          <div className="space-y-8 relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />
            
            {MESSAGES.map((msg, index) => (
              <motion.div
                key={msg.id}
                initial={{ 
                  opacity: 0, 
                  x: index % 2 === 0 ? -100 : 100,
                  rotate: index % 2 === 0 ? -10 : 10,
                  scale: 0.8
                }}
                whileInView={{ 
                  opacity: 1, 
                  x: 0,
                  rotate: 0,
                  scale: 1
                }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                  delay: index * 0.2 
                }}
                className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="flex-1 w-full">
                  <motion.div 
                    whileHover={{ 
                      scale: 1.03, 
                      y: -10,
                      boxShadow: "0 20px 40px rgba(0,0,0,0.4)" 
                    }}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:border-pink-500/50 transition-all duration-300 group cursor-default relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="flex items-center gap-3 mb-4">
                      <motion.div 
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center font-bold shadow-lg"
                      >
                        {msg.from[0]}
                      </motion.div>
                      <div>
                        <h4 className="font-bold text-lg group-hover:text-pink-400 transition-colors">{msg.from}</h4>
                        <p className="text-xs text-white/40 uppercase tracking-widest">{msg.date}</p>
                      </div>
                    </div>
                    <p className="text-white/80 leading-relaxed italic relative z-10">
                      "{msg.text}"
                    </p>
                    <Sparkles className="absolute -bottom-2 -right-2 text-white/5 group-hover:text-pink-500/20 transition-colors w-16 h-16 -rotate-12" />
                  </motion.div>
                </div>
                <div className="hidden md:flex w-12 h-12 rounded-full bg-slate-950 border-4 border-white/10 z-10 items-center justify-center">
                  <motion.div 
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.8)]" 
                  />
                </div>
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 text-center border-t border-white/10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex gap-2 text-pink-500">
            <Heart size={20} fill="currentColor" />
            <Heart size={20} fill="currentColor" />
            <Heart size={20} fill="currentColor" />
          </div>
          <p className="text-white/60 font-light tracking-widest uppercase text-sm">
            Made with love for {FRIEND_NAME}
          </p>
          <p className="text-white/20 text-xs mt-4">
            © 2026 Birthday Celebration. All rights reserved.
          </p>
        </motion.div>
      </footer>
    </div>
  );
}
