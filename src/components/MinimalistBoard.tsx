import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Circle } from 'lucide-react';

interface Departure {
  time: string;
  destination: string;
  via?: string;
  platform: string;
  status: 'on-time' | 'delayed' | 'boarding';
  minutes: number;
}

const departures: Departure[] = [
  { time: '14:23', destination: 'London Paddington', via: 'Reading', platform: '2', status: 'on-time', minutes: 5 },
  { time: '14:35', destination: 'Manchester Piccadilly', via: 'Birmingham', platform: '4', status: 'delayed', minutes: 17 },
  { time: '14:47', destination: 'Edinburgh Waverley', via: 'York', platform: '1', status: 'on-time', minutes: 29 },
  { time: '15:05', destination: 'Birmingham New Street', platform: '3', status: 'boarding', minutes: 47 },
  { time: '15:18', destination: 'Glasgow Central', via: 'Preston', platform: '5', status: 'on-time', minutes: 60 },
  { time: '15:32', destination: 'Cardiff Central', via: 'Bristol', platform: '2', status: 'on-time', minutes: 74 },
];

export function MinimalistBoard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 p-5">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-white">Departures</h2>
          <div className="text-emerald-100 text-sm tabular-nums">
            {currentTime.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </div>
        </div>
        <p className="text-emerald-100 text-sm">Tap a journey for details</p>
      </div>

      {/* Departures */}
      <div className="divide-y divide-slate-200">
        {departures.map((departure, index) => (
          <MinimalCard
            key={index}
            departure={departure}
            isSelected={selectedIndex === index}
            onSelect={() => setSelectedIndex(selectedIndex === index ? null : index)}
            delay={index * 0.1}
          />
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 bg-slate-50 text-center">
        <p className="text-slate-500 text-xs">Real-time departure information</p>
      </div>
    </div>
  );
}

function MinimalCard({
  departure,
  isSelected,
  onSelect,
  delay,
}: {
  departure: Departure;
  isSelected: boolean;
  onSelect: () => void;
  delay: number;
}) {
  const statusConfig = {
    'on-time': { color: 'emerald', text: 'On time', icon: true },
    delayed: { color: 'red', text: 'Delayed', icon: true },
    boarding: { color: 'blue', text: 'Boarding', icon: true },
  };

  const config = statusConfig[departure.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      onClick={onSelect}
      className="p-4 cursor-pointer hover:bg-slate-50 transition-colors active:bg-slate-100"
    >
      <div className="flex items-start justify-between gap-3">
        {/* Left Section */}
        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-slate-900 text-xl tabular-nums tracking-tight">{departure.time}</span>
            <span className="text-slate-400 text-sm">{departure.minutes} min</span>
          </div>
          
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-slate-900 truncate">{departure.destination}</h3>
          </div>
          
          {departure.via && (
            <div className="flex items-center gap-1.5 text-slate-500 text-sm mb-2">
              <ArrowRight size={14} />
              <span>via {departure.via}</span>
            </div>
          )}

          {/* Expanded Details */}
          <motion.div
            initial={false}
            animate={{ height: isSelected ? 'auto' : 0, opacity: isSelected ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-3 mt-3 border-t border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Scheduled departure</span>
                <span className="text-slate-900 tabular-nums">{departure.time}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">Platform</span>
                <span className="text-slate-900 tabular-nums">Platform {departure.platform}</span>
              </div>
              {departure.via && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Calling at</span>
                  <span className="text-slate-900">{departure.via}</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <div className="bg-slate-100 px-3 py-1 rounded-full">
            <span className="text-slate-900 text-sm tabular-nums">Plat {departure.platform}</span>
          </div>
          
          <div className={`flex items-center gap-1.5 bg-${config.color}-50 px-3 py-1 rounded-full`}>
            {config.icon && (
              <Circle className={`text-${config.color}-500 fill-${config.color}-500`} size={8} />
            )}
            <span className={`text-${config.color}-700 text-xs`}>{config.text}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
