'use client';

import { motion, Variants } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Vehicle from './map/components/Vehicle';

export default function Home() {
  const router = useRouter();
  const [isHovering, setIsHovering] = useState(false);

  // Background grid animation variants
  const gridVariants: Variants = {
    animate: {
      backgroundPosition: ['0px 0px', '40px 40px'],
      transition: {
        duration: 4,
        ease: 'linear',
        repeat: Infinity,
      },
    },
  };

  return (
    <div className="relative min-h-screen w-full bg-black overflow-hidden flex flex-col items-center justify-center font-sans text-white">
      
      {/* Animated Grid Background */}
      <motion.div
        variants={gridVariants}
        animate="animate"
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      
      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black pointer-events-none" />

      {/* Floating Background Vehicles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Car 1: Drives across top */}
        <motion.div
          initial={{ x: -200, y: 100, rotate: 10 }}
          animate={{ x: '120vw', rotate: 10 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 opacity-30 scale-75 blur-[1px]"
        >
          <Vehicle id="bg-1" type="EV" isParked={true} />
        </motion.div>

        {/* Car 2: Drives across bottom (slower) */}
        <motion.div
          initial={{ x: '120vw', y: '80vh', rotate: -5 }}
          animate={{ x: -200, rotate: -5 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear", delay: 2 }}
          className="absolute opacity-20 scale-125 blur-sm"
        >
           {/* We can reuse the Vehicle component but maybe rotate it? Or assume it drives backwards visually due to animation direction */}
          <Vehicle id="bg-2" type="Petrol" isParked={true} />
        </motion.div>
         
         {/* Car 3: Floating diagonally */}
        <motion.div
          initial={{ x: -100, y: '90vh', rotate: -45 }}
          animate={{ x: '100vw', y: -200 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 5 }}
          className="absolute opacity-10 scale-50"
        >
          <Vehicle id="bg-3" type="Diesel" isParked={true} />
        </motion.div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="text-6xl md:text-8xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]"
        >
          FUTURE<br/>PARKING
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-xl md:text-2xl text-slate-400 mb-12 max-w-2xl font-light"
        >
          Experience the next generation of automated vehicle slot management systems. Smart, efficient, and beautifully animated.
        </motion.p>

        {/* Interactive CTA Button */}
        <motion.button
          onHoverStart={() => setIsHovering(true)}
          onHoverEnd={() => setIsHovering(false)}
          onClick={() => router.push('/map')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative px-12 py-6 bg-white text-black rounded-full font-bold text-xl overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all hover:shadow-[0_0_50px_rgba(59,130,246,0.6)]"
        >
          {/* Button Background Gradient on Hover */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Button Content */}
          <span className="relative z-10 flex items-center justify-center space-x-3 group-hover:text-white transition-colors duration-300">
            <span>START ENGINE</span>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6 transform group-hover:translate-x-1 transition-transform duration-300" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </span>

          {/* Particle Effects (Simple dots) */}
          {isHovering && (
             <motion.div
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="absolute inset-0 z-0"
             >
                {[...Array(5)].map((_, i) => (
                   <motion.div
                     key={i}
                     className="absolute bg-white rounded-full w-1 h-1"
                     initial={{ x: '50%', y: '50%', opacity: 1 }}
                     animate={{ 
                       x: `${Math.random() * 200 - 100}%`, 
                       y: `${Math.random() * 200 - 100}%`, 
                       opacity: 0 
                      }}
                     transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1 }}
                   />
                ))}
             </motion.div>
          )}

        </motion.button>
        
        {/* Floating "Stats" or Details */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 1, duration: 0.8 }}
           className="mt-16 flex space-x-8 text-sm text-slate-500 font-mono"
        >
           <div className="flex flex-col items-center">
              <span className="text-2xl text-blue-400 font-bold mb-1">5</span>
              <span>SLOTS</span>
           </div>
           <div className="w-[1px] h-10 bg-slate-800" />
           <div className="flex flex-col items-center">
              <span className="text-2xl text-purple-400 font-bold mb-1">∞</span>
              <span>Queued</span>
           </div>
           <div className="w-[1px] h-10 bg-slate-800" />
           <div className="flex flex-col items-center">
              <span className="text-2xl text-green-400 font-bold mb-1">100%</span>
              <span>Uptime</span>
           </div>
        </motion.div>

      </div>
    </div>
  );
}
