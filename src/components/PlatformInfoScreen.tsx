import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Train, Clock, AlertCircle, ArrowRight, Bike, Coffee, Volume2, Wifi } from 'lucide-react';

interface TrainCarriage {
  number: number;
  class: '1' | '2';
  type?: 'bike' | 'restaurant' | 'quiet' | 'wifi';
}

interface PlatformTrain {
  trainNumber: string;
  destination: {
    nl: string;
    fr: string;
    de: string;
  };
  via: Array<{
    nl: string;
    fr: string;
    de: string;
  }>;
  platform: string;
  scheduledTime: string;
  actualTime?: string;
  delay?: number;
  status: 'arriving' | 'boarding' | 'departing' | 'delayed';
  direction: 'left' | 'right';
  carriages: TrainCarriage[];
  composition: string;
}

const currentTrain: PlatformTrain = {
  trainNumber: 'IC 1832',
  destination: { 
    nl: 'Oostende', 
    fr: 'Ostende', 
    de: 'Ostende' 
  },
  via: [
    { nl: 'Gent-Sint-Pieters', fr: 'Gand-Saint-Pierre', de: 'Gent-Sint-Pieters' },
    { nl: 'Brugge', fr: 'Bruges', de: 'Brügge' }
  ],
  platform: '3',
  scheduledTime: '14:35',
  actualTime: '14:35',
  status: 'arriving',
  direction: 'right',
  composition: '8 wagons',
  carriages: [
    { number: 1, class: '1', type: 'quiet' },
    { number: 2, class: '1', type: 'wifi' },
    { number: 3, class: '2' },
    { number: 4, class: '2', type: 'bike' },
    { number: 5, class: '2' },
    { number: 6, class: '2', type: 'restaurant' },
    { number: 7, class: '2' },
    { number: 8, class: '2', type: 'wifi' },
  ]
};

const upcomingTrains: Array<{
  time: string;
  destination: { nl: string; fr: string; de: string };
  platform: string;
  delay?: number;
}> = [
  { 
    time: '14:47', 
    destination: { nl: 'Brussel-Zuid', fr: 'Bruxelles-Midi', de: 'Brüssel-Süd' },
    platform: '3'
  },
  { 
    time: '15:05', 
    destination: { nl: 'Antwerpen-Centraal', fr: 'Anvers-Central', de: 'Antwerpen-Zentral' },
    platform: '3',
    delay: 3
  },
  { 
    time: '15:23', 
    destination: { nl: 'Luik-Guillemins', fr: 'Liège-Guillemins', de: 'Lüttich-Guillemins' },
    platform: '3'
  },
];

export function PlatformInfoScreen() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [trainPosition, setTrainPosition] = useState(-100);
  const [selectedLanguage, setSelectedLanguage] = useState<'nl' | 'fr' | 'de'>('nl');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Animate train arriving
  useEffect(() => {
    if (currentTrain.status === 'arriving') {
      const animation = setInterval(() => {
        setTrainPosition((prev) => {
          if (prev >= 0) return 0;
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(animation);
    } else {
      setTrainPosition(0);
    }
  }, [currentTrain.status]);

  // Auto-cycle languages
  useEffect(() => {
    const languages: ('nl' | 'fr' | 'de')[] = ['nl', 'fr', 'de'];
    let currentIndex = 0;
    
    const languageCycle = setInterval(() => {
      currentIndex = (currentIndex + 1) % languages.length;
      setSelectedLanguage(languages[currentIndex]);
    }, 6000);
    
    return () => clearInterval(languageCycle);
  }, []);

  const getStatusConfig = () => {
    switch (currentTrain.status) {
      case 'arriving':
        return {
          color: 'from-green-600 to-green-700',
          text: { nl: 'Trein komt aan', fr: 'Train en approche', de: 'Zug fährt ein' },
          icon: '→',
          pulse: true
        };
      case 'boarding':
        return {
          color: 'from-blue-600 to-blue-700',
          text: { nl: 'Nu instappen', fr: 'Embarquez maintenant', de: 'Jetzt einsteigen' },
          icon: '●',
          pulse: true
        };
      case 'departing':
        return {
          color: 'from-orange-600 to-orange-700',
          text: { nl: 'Trein vertrekt', fr: 'Train part', de: 'Zug fährt ab' },
          icon: '←',
          pulse: false
        };
      case 'delayed':
        return {
          color: 'from-red-600 to-red-700',
          text: { nl: 'Vertraagd', fr: 'Retardé', de: 'Verspätet' },
          icon: '!',
          pulse: false
        };
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <div className="bg-slate-950 rounded-xl shadow-2xl overflow-hidden border-2 border-blue-900/50">
      {/* Header with Platform Number and Status */}
      <div className={`bg-gradient-to-r ${statusConfig.color} p-4 border-b-2 border-blue-700 relative overflow-hidden`}>
        {statusConfig.pulse && (
          <motion.div
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-white/10"
          />
        )}
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="bg-white text-blue-900 px-4 py-2 rounded-lg">
                <div className="text-xs">SPOOR / VOIE / GLEIS</div>
                <div className="text-3xl tabular-nums">{currentTrain.platform}</div>
              </div>
              
              <div className="flex flex-col">
                <span className="text-white text-sm">{currentTrain.trainNumber}</span>
                <span className="text-blue-100 text-xs">{currentTrain.composition}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-white">
              <Clock size={18} />
              <span className="text-sm tabular-nums">
                {currentTime.toLocaleTimeString('nl-BE', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>

          {/* Status Banner */}
          <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 flex items-center justify-center gap-2">
            <span className="text-white text-2xl">{statusConfig.icon}</span>
            <span className="text-white">{statusConfig.text[selectedLanguage]}</span>
          </div>
        </div>
      </div>

      {/* Destination Info */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-4 border-b border-slate-700">
        <div className="flex items-center gap-2 mb-2">
          <Train className="text-blue-400" size={24} />
          <div className="flex-1">
            <div className="text-white text-xl mb-1">{currentTrain.destination[selectedLanguage]}</div>
            <div className="flex items-center gap-2 text-slate-300 text-sm">
              <span>via</span>
              <div className="flex items-center gap-2">
                {currentTrain.via.map((stop, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span>{stop[selectedLanguage]}</span>
                    {idx < currentTrain.via.length - 1 && <ArrowRight size={14} />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Time Info */}
        <div className="flex items-center gap-4 bg-slate-800/50 rounded-lg p-2">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 text-xs">
              {selectedLanguage === 'nl' && 'Vertrek'}
              {selectedLanguage === 'fr' && 'Départ'}
              {selectedLanguage === 'de' && 'Abfahrt'}
            </span>
            <span className="text-blue-400 text-lg tabular-nums">{currentTrain.scheduledTime}</span>
          </div>
          {currentTrain.delay && (
            <div className="bg-red-600 text-white px-2 py-1 rounded text-xs">
              +{currentTrain.delay} min
            </div>
          )}
        </div>
      </div>

      {/* Train Composition Visualization */}
      <div className="bg-slate-900 p-4 border-b border-slate-700">
        <div className="mb-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-slate-300 text-sm">
              {selectedLanguage === 'nl' && 'Treinsamenstelling'}
              {selectedLanguage === 'fr' && 'Composition du train'}
              {selectedLanguage === 'de' && 'Zugzusammenstellung'}
            </span>
            <div className="flex items-center gap-2 bg-slate-800 px-2 py-1 rounded">
              <span className="text-slate-400 text-xs">
                {selectedLanguage === 'nl' && 'Rijrichting'}
                {selectedLanguage === 'fr' && 'Sens de marche'}
                {selectedLanguage === 'de' && 'Fahrtrichtung'}
              </span>
              <ArrowRight className="text-blue-400" size={16} />
            </div>
          </div>
        </div>

        {/* Train Carriages */}
        <div className="overflow-x-auto pb-2">
          <motion.div
            initial={{ x: trainPosition + '%' }}
            animate={{ x: trainPosition + '%' }}
            className="flex gap-1 min-w-max"
          >
            {/* Locomotive */}
            <div className="flex-shrink-0">
              <div className="w-12 h-16 bg-gradient-to-br from-red-600 to-red-700 rounded-r-lg border-2 border-red-500 flex items-center justify-center relative">
                <Train className="text-white" size={20} />
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full animate-pulse" />
              </div>
            </div>

            {/* Carriages */}
            {currentTrain.carriages.map((carriage, idx) => (
              <TrainCarriage key={idx} carriage={carriage} language={selectedLanguage} />
            ))}
          </motion.div>
        </div>

        {/* Legend */}
        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-600 rounded border border-yellow-500" />
            <span className="text-slate-400">1e klas / 1ère / 1. Klasse</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-600 rounded border border-blue-500" />
            <span className="text-slate-400">2e klas / 2ème / 2. Klasse</span>
          </div>
        </div>
      </div>

      {/* Special Facilities */}
      <div className="bg-slate-800/50 p-3 border-b border-slate-700">
        <div className="text-slate-300 text-xs mb-2">
          {selectedLanguage === 'nl' && 'Faciliteiten in deze trein'}
          {selectedLanguage === 'fr' && 'Équipements dans ce train'}
          {selectedLanguage === 'de' && 'Ausstattung in diesem Zug'}
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-1 bg-slate-700 px-2 py-1 rounded">
            <Bike size={14} className="text-green-400" />
            <span className="text-slate-300 text-xs">Wagon 4</span>
          </div>
          <div className="flex items-center gap-1 bg-slate-700 px-2 py-1 rounded">
            <Coffee size={14} className="text-orange-400" />
            <span className="text-slate-300 text-xs">Wagon 6</span>
          </div>
          <div className="flex items-center gap-1 bg-slate-700 px-2 py-1 rounded">
            <Volume2 size={14} className="text-purple-400" />
            <span className="text-slate-300 text-xs line-through">Wagon 1</span>
          </div>
          <div className="flex items-center gap-1 bg-slate-700 px-2 py-1 rounded">
            <Wifi size={14} className="text-blue-400" />
            <span className="text-slate-300 text-xs">Wagon 2,8</span>
          </div>
        </div>
      </div>

      {/* Upcoming Trains */}
      <div className="bg-slate-900 p-3">
        <div className="text-slate-400 text-xs mb-2">
          {selectedLanguage === 'nl' && 'Volgende treinen op dit spoor'}
          {selectedLanguage === 'fr' && 'Prochains trains sur cette voie'}
          {selectedLanguage === 'de' && 'Nächste Züge auf diesem Gleis'}
        </div>
        <div className="space-y-1.5">
          {upcomingTrains.map((train, idx) => (
            <div key={idx} className="flex items-center justify-between bg-slate-800/50 rounded p-2">
              <div className="flex items-center gap-3">
                <span className="text-blue-400 tabular-nums text-sm">{train.time}</span>
                <span className="text-slate-300 text-sm">{train.destination[selectedLanguage]}</span>
              </div>
              {train.delay ? (
                <span className="text-red-400 text-xs">+{train.delay} min</span>
              ) : (
                <span className="text-green-400 text-xs">
                  {selectedLanguage === 'nl' && 'Op tijd'}
                  {selectedLanguage === 'fr' && 'À l\'heure'}
                  {selectedLanguage === 'de' && 'Pünktlich'}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="bg-slate-950 p-2 border-t border-slate-700">
        <div className="flex items-center justify-center gap-2">
          <AlertCircle size={12} className="text-slate-500" />
          <span className="text-slate-500 text-[10px]">
            {selectedLanguage === 'nl' && 'Controleer uw wagon voordat u instapt'}
            {selectedLanguage === 'fr' && 'Vérifiez votre wagon avant d\'embarquer'}
            {selectedLanguage === 'de' && 'Überprüfen Sie Ihren Wagen vor dem Einsteigen'}
          </span>
        </div>
      </div>
    </div>
  );
}

function TrainCarriage({ carriage, language }: { carriage: TrainCarriage; language: 'nl' | 'fr' | 'de' }) {
  const isFirstClass = carriage.class === '1';
  
  const getIcon = () => {
    switch (carriage.type) {
      case 'bike':
        return <Bike size={12} className="text-green-400" />;
      case 'restaurant':
        return <Coffee size={12} className="text-orange-400" />;
      case 'quiet':
        return <Volume2 size={12} className="text-purple-400" />;
      case 'wifi':
        return <Wifi size={12} className="text-blue-400" />;
      default:
        return null;
    }
  };

  return (
    <div className="flex-shrink-0 relative">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: carriage.number * 0.1 }}
        className={`w-10 h-16 rounded border-2 flex flex-col items-center justify-center ${
          isFirstClass
            ? 'bg-gradient-to-br from-yellow-600 to-yellow-700 border-yellow-500'
            : 'bg-gradient-to-br from-blue-600 to-blue-700 border-blue-500'
        }`}
      >
        {/* Carriage Number */}
        <div className="text-white text-xs mb-1">{carriage.number}</div>
        
        {/* Class Indicator */}
        <div className="text-white/80 text-[10px]">{carriage.class}</div>
        
        {/* Special Icon */}
        {carriage.type && (
          <div className="absolute -top-1 -right-1 bg-slate-900 rounded-full p-0.5 border border-slate-700">
            {getIcon()}
          </div>
        )}
      </motion.div>

      {/* Windows */}
      <div className="absolute inset-0 flex items-center justify-center gap-1 pointer-events-none">
        <div className="w-1 h-1 bg-white/40 rounded-full" />
        <div className="w-1 h-1 bg-white/40 rounded-full" />
      </div>
    </div>
  );
}
