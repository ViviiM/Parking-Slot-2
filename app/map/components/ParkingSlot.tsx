'use client';

import { ReactNode } from 'react';

interface ParkingSlotProps {
  id: string;
  name: string;
  isOccupied: boolean;
  children?: ReactNode;
}

const ParkingSlot = ({ id, name, isOccupied, children }: ParkingSlotProps) => {
  return (
    <div
      data-slot-id={id}
      className={`
        relative w-32 h-56 
        border-x-2 border-t-2 border-white/50 
        bg-black/20 backdrop-blur-sm
        flex flex-col items-center justify-end pb-4
        transition-colors duration-300
        ${isOccupied ? 'border-red-500/50 bg-red-500/10' : 'border-green-500/50 bg-green-500/10 hover:bg-green-500/20'}
      `}
    >
      {/* Slot Name */}
      <div className="absolute top-2 text-white/70 font-mono text-xl font-bold tracking-widest border border-white/30 px-2 py-0.5 rounded">
        {name}
      </div>

      {/* Floor Markings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-32 border border-dashed border-white/20 rounded opacity-50 pointer-events-none" />

      {/* Vehicle Container */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        {children}
      </div>

      {/* Status Light */}
      <div className={`absolute -bottom-3 w-16 h-1 rounded-full ${isOccupied ? 'bg-red-500 shadow-[0_0_10px_red]' : 'bg-green-500 shadow-[0_0_10px_green]'}`} />
    </div>
  );
};

export default ParkingSlot;
