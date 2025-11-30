import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Train, Clock, ArrowRight } from 'lucide-react';

interface Departure {
  time: string;
  destination: {
    nl: string;
    fr: string;
    de: string;
  };
  via?: {
    nl: string;
    fr: string;
    de: string;
  };
  platform: string;
  status: 'on-time' | 'delayed' | 'boarding';
  delay?: number;
}

const departures: Departure[] = [
  { 
    time: '14:23', 
    destination: { nl: 'Brussel-Centraal', fr: 'Bruxelles-Central', de: 'Brüssel-Zentral' },
    via: { nl: 'Mechelen', fr: 'Malines', de: 'Mecheln' },
    platform: '2', 
    status: 'on-time' 
  },
  { 
    time: '14:35', 
    destination: { nl: 'Antwerpen-Centraal', fr: 'Anvers-Central', de: 'Antwerpen-Zentral' },
    via: { nl: 'Lier', fr: 'Lierre', de: 'Lier' },
    platform: '4', 
    status: 'delayed',
    delay: 5
  },
  { 
    time: '14:47', 
    destination: { nl: 'Gent-Sint-Pieters', fr: 'Gand-Saint-Pierre', de: 'Gent-Sint-Pieters' },
    via: { nl: 'Dendermonde', fr: 'Termonde', de: 'Dendermonde' },
    platform: '1', 
    status: 'on-time' 
  },
  { 
    time: '15:05', 
    destination: { nl: 'Luik-Guillemins', fr: 'Liège-Guillemins', de: 'Lüttich-Guillemins' },
    platform: '3', 
    status: 'boarding' 
  },
  { 
    time: '15:18', 
    destination: { nl: 'Charleroi-Zuid', fr: 'Charleroi-Sud', de: 'Charleroi-Süd' },
    platform: '5', 
    status: 'on-time' 
  },
  { 
    time: '15:32', 
    destination: { nl: 'Brugge', fr: 'Bruges', de: 'Brügge' },
    via: { nl: 'Gent', fr: 'Gand', de: 'Gent' },
    platform: '2', 
    status: 'on-time' 
  },
];

export function DepartureBoardScreen() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gradient-to-b from-slate-900 to-slate-950 rounded-xl shadow-2xl overflow-hidden border-2 border-slate-700">
      {/* Multilingual Header */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 p-4 border-b-2 border-blue-700">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Train className="text-blue-100" size={24} />
            <div className="flex flex-col">
              <span className="text-blue-100">Vertrek / Départs / Abfahrt</span>
              <span className="text-blue-300 text-xs">NMBS / SNCB</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-blue-100">
            <Clock size={18} />
            <span className="text-sm tabular-nums">
              {currentTime.toLocaleTimeString('nl-BE', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>
      </div>

      {/* Multilingual Column Headers */}
      <div className="grid grid-cols-[70px_1fr_55px] gap-2 p-3 bg-slate-800/80 border-b border-slate-700">
        <div className="text-slate-300 text-xs">
          <div>TIJD</div>
          <div className="text-[10px] text-slate-400">HEURE / ZEIT</div>
        </div>
        <div className="text-slate-300 text-xs">
          <div>BESTEMMING</div>
          <div className="text-[10px] text-slate-400">DESTINATION / ZIEL</div>
        </div>
        <div className="text-slate-300 text-xs text-center">
          <div>SPOOR</div>
          <div className="text-[10px] text-slate-400">VOIE / GL.</div>
        </div>
      </div>

      {/* Departures List */}
      <div className="divide-y divide-slate-700/50">
        {departures.map((departure, index) => (
          <DepartureRow key={index} departure={departure} delay={index * 0.1} />
        ))}
      </div>

      {/* Multilingual Footer */}
      <div className="bg-slate-900 p-3 text-center border-t-2 border-slate-700">
        <div className="text-slate-300 text-xs">
          <div>Controleer de perronborden voor het instappen</div>
          <div className="text-slate-400 text-[10px] mt-1">
            Vérifiez les écrans de quai avant d'embarquer • Überprüfen Sie die Bahnsteigtafeln vor dem Einsteigen
          </div>
        </div>
      </div>
    </div>
  );
}

function DepartureRow({ departure, delay }: { departure: Departure; delay: number }) {
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    const flipInterval = setInterval(() => {
      setIsFlipping(true);
      setTimeout(() => setIsFlipping(false), 600);
    }, Math.random() * 10000 + 15000);

    return () => clearInterval(flipInterval);
  }, []);

  // Status icon and color
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'on-time':
        return <div className="w-3 h-3 rounded-full bg-green-500 flex items-center justify-center">
          <div className="w-1.5 h-1.5 bg-white rounded-full" />
        </div>;
      case 'delayed':
        return <div className="w-3 h-3 rounded-full bg-red-500 flex items-center justify-center">
          <div className="w-1 h-1 bg-white" />
        </div>;
      case 'boarding':
        return <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse">
          <div className="w-full h-full rounded-full bg-blue-300 animate-ping" />
        </div>;
      default:
        return null;
    }
  };

  const getStatusText = (status: string, delay?: number) => {
    switch (status) {
      case 'on-time':
        return { nl: 'Op tijd', fr: 'À l\'heure', de: 'Pünktlich', color: 'text-green-400' };
      case 'delayed':
        return { 
          nl: `+${delay} min`, 
          fr: `+${delay} min`, 
          de: `+${delay} Min`, 
          color: 'text-red-400' 
        };
      case 'boarding':
        return { nl: 'Instappen', fr: 'Embarquer', de: 'Einsteigen', color: 'text-blue-400' };
      default:
        return { nl: '', fr: '', de: '', color: 'text-slate-400' };
    }
  };

  const statusInfo = getStatusText(departure.status, departure.delay);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="grid grid-cols-[70px_1fr_55px] gap-2 p-3 hover:bg-slate-800/50 transition-colors"
    >
      {/* Time */}
      <div className="flex items-center">
        <span className="text-blue-100 text-lg tabular-nums tracking-wider">{departure.time}</span>
      </div>

      {/* Destination with multilingual support */}
      <div className="flex flex-col min-w-0">
        <div className="flex items-center gap-2">
          {getStatusIcon(departure.status)}
          <div className="flex-1 min-w-0">
            <div className="text-white tracking-wide truncate">{departure.destination.nl}</div>
            <div className="text-slate-400 text-xs truncate">
              {departure.destination.fr} • {departure.destination.de}
            </div>
            {departure.via && (
              <div className="flex items-center gap-1 text-slate-500 text-xs mt-0.5">
                <ArrowRight size={10} />
                <span>{departure.via.nl}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Platform */}
      <div className="flex flex-col items-center justify-center">
        <div className="bg-blue-600 text-white px-3 py-1 rounded text-center tabular-nums min-w-[40px]">
          {departure.platform}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={isFlipping ? 'flipping' : 'static'}
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: 90, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className={`text-xs mt-1 text-center ${statusInfo.color}`}
          >
            {statusInfo.nl}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
