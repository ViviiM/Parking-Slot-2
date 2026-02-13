'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Vehicle, { VehicleType } from './components/Vehicle';
import ParkingSlot from './components/ParkingSlot';

interface IVehicle {
  id: string;
  type: VehicleType;
}

interface ISlot {
  id: string;
  name: string;
  vehicleId: string | null;
}

const INITIAL_SLOTS: ISlot[] = [
  { id: 'slot-1', name: 'B1', vehicleId: null },
  { id: 'slot-2', name: 'B2', vehicleId: null },
  { id: 'slot-3', name: 'B3', vehicleId: null },
  { id: 'slot-4', name: 'B4', vehicleId: null },
  { id: 'slot-5', name: 'B5', vehicleId: null },
];

const VEHICLE_TYPES: VehicleType[] = ['Petrol', 'Diesel', 'EV', 'Disabled'];

export default function MapPage() {
  const [queue, setQueue] = useState<IVehicle[]>([]);
  const [slots, setSlots] = useState<ISlot[]>(INITIAL_SLOTS);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Generate random queue
    const initialQueue = Array.from({ length: 5 }).map((_, i) => ({
      id: `vehicle-${i}-${Date.now()}`,
      type: VEHICLE_TYPES[Math.floor(Math.random() * VEHICLE_TYPES.length)],
    }));
    setQueue(initialQueue);
  }, []);

  const handlePark = (vehicleId: string, slotId: string) => {
    // Check if slot is occupied
    const slotIndex = slots.findIndex((s) => s.id === slotId);
    if (slotIndex === -1 || slots[slotIndex].vehicleId) return; // Slot invalid or occupied

    // Move from queue to slot
    const vehicle = queue.find((v) => v.id === vehicleId);
    if (!vehicle) return;

    // Update state
    setQueue((prev) => prev.filter((v) => v.id !== vehicleId));
    setSlots((prev) => {
      const newSlots = [...prev];
      newSlots[slotIndex] = { ...newSlots[slotIndex], vehicleId: vehicleId };
      return newSlots;
    });
  };

  const getVehicleById = (id: string | null) => {
    // This helper might need to search both queue (for initial logic) and a "parked" state if we kept them separate?
    // But since we REMOVE from queue and ADD to slot state, the vehicle object data (type) must be preserved.
    // The simplest way is to store the full vehicle object in the slot, or keep a master list of all vehicles.
    // Let's store full vehicle object in slot for simplicity or search in a "allVehicles" map.
    // Since we remove from Queue, we lose the type info unless we saved it.
    // Wait, the state update above loses the vehicle object if `queue` is the only source of truth.
    // Better: Helper `allVehicles` state or just pass the type during drop?
    // Let's use `parkedVehicles` map.
    return parkedVehicles.find((v) => v.id === id);
  };

  const [parkedVehicles, setParkedVehicles] = useState<IVehicle[]>([]);

  // Wrap handlePark to also update parkedVehicles ref/state
  const handleParkWrapped = (vehicleId: string, slotId: string) => {
    const slot = slots.find(s => s.id === slotId);
    if (slot?.vehicleId) return;

    const vehicle = queue.find((v) => v.id === vehicleId);
    if (!vehicle) return;

    setParkedVehicles((prev) => [...prev, vehicle]);
    setQueue((prev) => prev.filter((v) => v.id !== vehicleId));
    setSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, vehicleId } : s))
    );
  };
  
  // Re-generate queue if empty?
  useEffect(() => {
     if (queue.length === 0 && mounted) {
        const timeout = setTimeout(() => {
             const newVehicle: IVehicle = {
                 id: `vehicle-${Date.now()}`,
                 type: VEHICLE_TYPES[Math.floor(Math.random() * VEHICLE_TYPES.length)],
             };
             setQueue([newVehicle]);
        }, 2000);
        return () => clearTimeout(timeout);
     }
  }, [queue, mounted]);

  if (!mounted) return <div className="min-h-screen bg-neutral-900 text-white flex items-center justify-center">Loading Parking System...</div>;

  return (
    <div className="min-h-screen w-full bg-neutral-900 text-white flex flex-col relative font-sans">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-neutral-900 to-black z-0 pointer-events-none" />
      
      {/* Top: Parking Slots */}
      <div className="relative z-10 w-full flex justify-center items-start pt-10 px-4 space-x-4">
        {slots.map((slot) => {
           const vehicle = parkedVehicles.find(v => v.id === slot.vehicleId);
           return (
            <ParkingSlot 
              key={slot.id} 
              id={slot.id} 
              name={slot.name} 
              isOccupied={!!slot.vehicleId}
            >
              <AnimatePresence>
                {vehicle && (
                  <Vehicle
                    key={vehicle.id}
                    id={vehicle.id}
                    type={vehicle.type}
                    isParked={true}
                  />
                )}
              </AnimatePresence>
            </ParkingSlot>
          );
        })}
      </div>

      {/* Middle/Bottom Area */}
      <div className="flex-1 flex justify-between items-end p-8 w-full relative z-10">
        
        {/* Left Bottom: Queue */}
        <div className="flex flex-col items-start space-y-4">
          <h2 className="text-xl font-bold text-slate-400 mb-4 animate-pulse">Waiting Queue</h2>
          <div className="flex space-x-4 p-4 min-h-[200px] items-center overflow-x-auto max-w-[50vw]">
            <AnimatePresence mode="popLayout">
              {queue.map((vehicle, index) => (
                <motion.div
                  key={vehicle.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8, x: -20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.5, y: 20 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                    delay: index * 0.1 
                  }}
                  className="relative shrink-0"
                >
                  <Vehicle
                    id={vehicle.id}
                    type={vehicle.type}
                    onPark={handleParkWrapped}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Bottom: Exit & Building Entry */}
        <div className="relative group">
            {/* Glass Container */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 w-[400px] flex flex-col items-center shadow-2xl overflow-hidden relative">
                
                {/* Shine Effect */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
                
                {/* Header */}
                <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-400 mb-4 tracking-tight">
                    Entry towards Building
                </div>

                {/* Elevators UI */}
                <div className="flex space-x-6 w-full justify-center py-4">
                    {/* Elevator 1 */}
                    <div className="flex flex-col items-center space-y-2">
                         <div className="w-16 h-24 bg-slate-800 rounded border border-slate-600 relative overflow-hidden shadow-inner flex items-center justify-center">
                             <div className="w-[1px] h-full bg-slate-900" /> {/* Door split */}
                             <motion.div 
                                className="absolute inset-x-0 bottom-0 bg-yellow-400/20"
                                animate={{ height: ["0%", "100%", "0%"] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                             />
                             <div className="absolute top-1 text-[8px] text-yellow-500 font-mono">03</div>
                         </div>
                         <span className="text-xs text-slate-400">Lift A</span>
                    </div>

                    {/* Elevator 2 */}
                    <div className="flex flex-col items-center space-y-2">
                         <div className="w-16 h-24 bg-slate-800 rounded border border-slate-600 relative overflow-hidden shadow-inner flex items-center justify-center">
                             <div className="w-[1px] h-full bg-slate-900" /> {/* Door split */}
                             <motion.div 
                                className="absolute inset-x-0 bottom-0 bg-blue-400/20"
                                animate={{ height: ["100%", "0%", "100%"] }}
                                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                             />
                             <div className="absolute top-1 text-[8px] text-blue-500 font-mono">G</div>
                         </div>
                         <span className="text-xs text-slate-400">Lift B</span>
                    </div>
                </div>

                {/* Exit Sign */}
                <div className="mt-6 px-6 py-2 bg-red-500/20 border border-red-500/50 rounded text-red-300 font-bold uppercase tracking-widest text-sm flex items-center space-x-2 shadow-[0_0_15px_rgba(239,68,68,0.3)] animate-pulse">
                   <span>Exit Path</span>
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </div>

            </div>
            
            {/* Floor Reflection Gradient */}
            <div className="absolute -bottom-10 left-0 right-0 h-20 bg-gradient-to-t from-blue-500/20 to-transparent blur-xl pointer-events-none opacity-50" />
        </div>

      </div>

    </div>
  );
}
