import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Train, Wifi, Battery } from 'lucide-react';

interface Departure {
  time: string;
  destination: string;
  platform: string;
  status: 'on-time' | 'delayed' | 'boarding' | 'cancelled';
  carriages: number;
}

const departures: Departure[] = [
  { time: '14:23', destination: 'London Paddington', platform: '2', status: 'on-time', carriages: 8 },
  { time: '14:35', destination: 'Manchester Piccadilly', platform: '4', status: 'delayed', carriages: 6 },
  { time: '14:47', destination: 'Edinburgh Waverley', platform: '1', status: 'on-time', carriages: 10 },
  { time: '15:05', destination: 'Birmingham New Street', platform: '3', status: 'boarding', carriages: 6 },
  { time: '15:18', destination: 'Glasgow Central', platform: '5', status: 'on-time', carriages: 8 },
];

export function ModernLEDBoard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [pulseIndex, setPulseIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const pulse = setInterval(() => {
      setPulseIndex((prev) => (prev + 1) % departures.length);
    }, 3000);
    return () => clearInterval(pulse);
  }, []);

  return (
    <div className="bg-slate-950 rounded-xl shadow-2xl overflow-hidden border border-blue-900/50">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-blue-950 to-blue-900 p-3 flex items-center justify-between border-b border-blue-800">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
          <span className="text-blue-100 text-sm">Live Departures</span>
        </div>
        <div className="flex items-center gap-3 text-blue-200">
          <Wifi size={16} />
          <Battery size={16} />
          <span className="text-sm tabular-nums">
            {currentTime.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>

      {/* Main Display */}
      <div className="p-4 space-y-3">
        {departures.map((departure, index) => (
          <LEDCard
            key={index}
            departure={departure}
            isActive={index === pulseIndex}
            delay={index * 0.15}
          />
        ))}
      </div>

      {/* Bottom Info Bar */}
      <div className="bg-gradient-to-r from-blue-950 to-blue-900 p-3 border-t border-blue-800">
        <div className="flex items-center justify-center gap-2">
          <Train className="text-blue-300" size={16} />
          <span className="text-blue-200 text-xs">Next update in real-time</span>
        </div>
      </div>
    </div>
  );
}

function LEDCard({ departure, isActive, delay }: { departure: Departure; isActive: boolean; delay: number }) {
  const statusColors = {
    'on-time': 'from-emerald-500 to-emerald-600',
    delayed: 'from-red-500 to-red-600',
    boarding: 'from-blue-500 to-blue-600',
    cancelled: 'from-gray-500 to-gray-600',
  };

  const statusText = {
    'on-time': 'On Time',
    delayed: 'Delayed',
    boarding: 'Boarding Now',
    cancelled: 'Cancelled',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={`relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg p-4 border transition-all duration-300 ${
        isActive ? 'border-blue-500 shadow-lg shadow-blue-500/20' : 'border-slate-700'
      }`}
    >
      {/* Time and Platform */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-baseline gap-3">
          <span className="text-blue-400 text-2xl tabular-nums tracking-tight">{departure.time}</span>
          <div className="flex items-center gap-1">
            <span className="text-slate-500 text-xs">Platform</span>
            <span className="text-white bg-blue-600 px-2 py-0.5 rounded text-sm tabular-nums">
              {departure.platform}
            </span>
          </div>
        </div>
      </div>

      {/* Destination */}
      <div className="mb-3">
        <div className="text-white text-lg tracking-wide">{departure.destination}</div>
        <div className="text-slate-400 text-xs mt-1">{departure.carriages} carriages</div>
      </div>

      {/* Status Badge */}
      <div className="flex items-center gap-2">
        <div className={`bg-gradient-to-r ${statusColors[departure.status]} px-3 py-1 rounded-full flex items-center gap-2`}>
          <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
          <span className="text-white text-xs">{statusText[departure.status]}</span>
        </div>
      </div>

      {/* Animated border pulse for active card */}
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 border-2 border-blue-400 rounded-lg pointer-events-none"
        />
      )}
    </motion.div>
  );
}
