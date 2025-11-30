import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Train, Clock } from 'lucide-react';

interface Departure {
  time: string;
  destination: string;
  platform: string;
  status: string;
}

const departures: Departure[] = [
  { time: '14:23', destination: 'London Paddington', platform: '2', status: 'On Time' },
  { time: '14:35', destination: 'Manchester Piccadilly', platform: '4', status: 'Delayed 5 min' },
  { time: '14:47', destination: 'Edinburgh Waverley', platform: '1', status: 'On Time' },
  { time: '15:05', destination: 'Birmingham New Street', platform: '3', status: 'On Time' },
  { time: '15:18', destination: 'Glasgow Central', platform: '5', status: 'Boarding' },
  { time: '15:32', destination: 'Cardiff Central', platform: '2', status: 'On Time' },
];

export function ClassicFlipBoard() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gradient-to-b from-amber-900 to-amber-950 rounded-xl shadow-2xl overflow-hidden border-4 border-amber-800">
      {/* Header */}
      <div className="bg-amber-800 p-4 flex items-center justify-between border-b-2 border-amber-700">
        <div className="flex items-center gap-2">
          <Train className="text-amber-100" size={24} />
          <span className="text-amber-100">Departures</span>
        </div>
        <div className="flex items-center gap-2 text-amber-100">
          <Clock size={18} />
          <span className="text-sm tabular-nums">
            {currentTime.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>

      {/* Column Headers */}
      <div className="grid grid-cols-[80px_1fr_60px_100px] gap-2 p-3 bg-amber-950/50 border-b border-amber-800/50">
        <div className="text-amber-300 text-xs uppercase tracking-wide">Time</div>
        <div className="text-amber-300 text-xs uppercase tracking-wide">Destination</div>
        <div className="text-amber-300 text-xs uppercase tracking-wide">Plat</div>
        <div className="text-amber-300 text-xs uppercase tracking-wide">Status</div>
      </div>

      {/* Departures List */}
      <div className="divide-y divide-amber-800/30">
        {departures.map((departure, index) => (
          <FlipBoardRow key={index} departure={departure} delay={index * 0.1} />
        ))}
      </div>

      {/* Footer */}
      <div className="bg-amber-950 p-3 text-center text-amber-300 text-xs border-t-2 border-amber-800">
        Please check platform displays before boarding
      </div>
    </div>
  );
}

function FlipBoardRow({ departure, delay }: { departure: Departure; delay: number }) {
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    const flipInterval = setInterval(() => {
      setIsFlipping(true);
      setTimeout(() => setIsFlipping(false), 600);
    }, Math.random() * 10000 + 15000);

    return () => clearInterval(flipInterval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="grid grid-cols-[80px_1fr_60px_100px] gap-2 p-3 hover:bg-amber-900/30 transition-colors"
    >
      <div className="text-amber-100 tabular-nums tracking-wider">{departure.time}</div>
      <div className="text-amber-100 tracking-wide truncate">{departure.destination}</div>
      <div className="text-amber-100 text-center tabular-nums">{departure.platform}</div>
      <AnimatePresence mode="wait">
        <motion.div
          key={isFlipping ? 'flipping' : 'static'}
          initial={{ rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: 90, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={`text-xs ${
            departure.status.includes('Delayed')
              ? 'text-red-400'
              : departure.status === 'Boarding'
              ? 'text-green-400'
              : 'text-amber-100'
          }`}
        >
          {departure.status}
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
