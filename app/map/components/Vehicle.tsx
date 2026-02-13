'use client';

import { motion, PanInfo } from 'framer-motion';
import { ReactNode } from 'react';

export type VehicleType = 'Petrol' | 'Diesel' | 'EV' | 'Disabled';

interface VehicleProps {
  id: string;
  type: VehicleType;
  onPark?: (vehicleId: string, slotId: string) => void;
  isParked?: boolean;
}

const Vehicle = ({ id, type, onPark, isParked }: VehicleProps) => {
  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (!onPark) return;
    
    // Check what creates are under the cursor
    const point = info.point;
    const elements = document.elementsFromPoint(point.x, point.y);
    
    const slot = elements.find((el) => (el as HTMLElement).dataset.slotId);
    
    if (slot) {
      const slotId = (slot as HTMLElement).dataset.slotId;
      if (slotId) {
        onPark(id, slotId);
      }
    }
  };

  // Vehicle Visuals
  const getColors = () => {
    switch (type) {
      case 'Petrol':
        return 'bg-gradient-to-br from-red-500 to-red-700 border-red-900';
      case 'Diesel':
        return 'bg-gradient-to-br from-slate-600 to-slate-800 border-slate-900';
      case 'EV':
        return 'bg-gradient-to-br from-emerald-400 to-cyan-500 border-emerald-600 shadow-emerald-500/50';
      case 'Disabled':
        return 'bg-gradient-to-br from-blue-500 to-blue-700 border-blue-900';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <motion.div
      layoutId={id}
      whileHover={{ scale: 1.05, zIndex: 10 }}
      whileDrag={{ scale: 1.1, zIndex: 50, rotate: 2 }}
      drag={!isParked} 
      dragSnapToOrigin={true} // Snaps back if not dropped successfully (logic will handle successful drop by removing from queue)
      onDragEnd={handleDragEnd}
      className={`
        relative w-24 h-40 rounded-xl shadow-xl flex flex-col items-center justify-center 
        border-2 cursor-grab active:cursor-grabbing
        ${getColors()}
        transition-colors duration-300
      `}
    >
      {/* Roof / Windshield */}
      <div className="w-20 h-10 bg-black/20 rounded-t-lg mb-1 backdrop-blur-sm border-b border-white/10" />
      
      {/* Body Detail */}
      <div className="text-white font-bold text-xs uppercase tracking-wider mb-2 drop-shadow-md">
        {type}
      </div>

      {/* Lights (Headlights) */}
      <div className="absolute top-2 w-full flex justify-between px-2">
        <div className={`w-3 h-5 rounded-full ${type === 'EV' ? 'bg-cyan-200 shadow-cyan-400 shadow-[0_0_10px]' : 'bg-yellow-200 shadow-yellow-400 shadow-[0_0_8px]'}`} />
        <div className={`w-3 h-5 rounded-full ${type === 'EV' ? 'bg-cyan-200 shadow-cyan-400 shadow-[0_0_10px]' : 'bg-yellow-200 shadow-yellow-400 shadow-[0_0_8px]'}`} />
      </div>

      {/* Rear Lights */}
      <div className="absolute bottom-2 w-full flex justify-between px-2">
        <div className="w-3 h-2 bg-red-500 rounded-sm shadow-red-500 shadow-[0_0_5px]" />
        <div className="w-3 h-2 bg-red-500 rounded-sm shadow-red-500 shadow-[0_0_5px]" />
      </div>

      {/* Wheels Hints (using pseudo-elements usually better, but div works) */}
      <div className="absolute -left-1 top-6 w-1 h-8 bg-black rounded-l" />
      <div className="absolute -right-1 top-6 w-1 h-8 bg-black rounded-r" />
      <div className="absolute -left-1 bottom-6 w-1 h-8 bg-black rounded-l" />
      <div className="absolute -right-1 bottom-6 w-1 h-8 bg-black rounded-r" />

      {/* Disabled Icon */}
      {type === 'Disabled' && (
        <div className="absolute inset-0 flex items-center justify-center opacity-30">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /> 
                {/* Just a placeholder arrow/icon. Proper wheelchair icon would be better but this suffices for "different UI" */}
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.536 8.464a5 5 0 000 7.072m-2.828-9.9a9 9 0 000 12.728" />
             </svg>
        </div>
      )}
      
      {/* EV Charging Symbol */}
      {type === 'EV' && (
         <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
            </svg>
         </div>
      )}

    </motion.div>
  );
};

export default Vehicle;
