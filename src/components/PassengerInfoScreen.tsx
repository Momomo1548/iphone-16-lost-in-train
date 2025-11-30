import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  Info, 
  MapPin, 
  Train, 
  Utensils, 
  Wifi, 
  Accessibility, 
  ShoppingBag, 
  AlertTriangle,
  ArrowRight,
  Ticket,
  Users,
  Clock,
  Navigation
} from 'lucide-react';

interface InfoSection {
  id: string;
  icon: any;
  iconColor: string;
  title: {
    nl: string;
    fr: string;
    de: string;
  };
  content: {
    nl: string;
    fr: string;
    de: string;
  };
  type: 'navigation' | 'service' | 'emergency' | 'connection';
}

const infoSections: InfoSection[] = [
  {
    id: 'platforms',
    icon: Navigation,
    iconColor: 'text-blue-500',
    title: { 
      nl: 'Perrons 1-3: Links', 
      fr: 'Voies 1-3: Gauche', 
      de: 'Gleise 1-3: Links' 
    },
    content: { 
      nl: 'Volg de blauwe pijlen', 
      fr: 'Suivez les flèches bleues', 
      de: 'Folgen Sie den blauen Pfeilen' 
    },
    type: 'navigation'
  },
  {
    id: 'platforms-right',
    icon: Navigation,
    iconColor: 'text-green-500',
    title: { 
      nl: 'Perrons 4-6: Rechts', 
      fr: 'Voies 4-6: Droite', 
      de: 'Gleise 4-6: Rechts' 
    },
    content: { 
      nl: 'Volg de groene pijlen', 
      fr: 'Suivez les flèches vertes', 
      de: 'Folgen Sie den grünen Pfeilen' 
    },
    type: 'navigation'
  },
  {
    id: 'tickets',
    icon: Ticket,
    iconColor: 'text-purple-500',
    title: { 
      nl: 'Ticketautomaten', 
      fr: 'Distributeurs de billets', 
      de: 'Fahrkartenautomaten' 
    },
    content: { 
      nl: 'Hoofdhal, links van de ingang', 
      fr: 'Hall principal, à gauche de l\'entrée', 
      de: 'Haupthalle, links vom Eingang' 
    },
    type: 'service'
  },
  {
    id: 'connection-brussels',
    icon: Train,
    iconColor: 'text-blue-400',
    title: { 
      nl: 'Brussel: Spoor 2, 4, 6', 
      fr: 'Bruxelles: Voie 2, 4, 6', 
      de: 'Brüssel: Gleis 2, 4, 6' 
    },
    content: { 
      nl: 'Elke 15 min • 45 min reistijd', 
      fr: 'Chaque 15 min • 45 min de trajet', 
      de: 'Alle 15 Min • 45 Min Fahrzeit' 
    },
    type: 'connection'
  },
  {
    id: 'connection-antwerp',
    icon: Train,
    iconColor: 'text-orange-400',
    title: { 
      nl: 'Antwerpen: Spoor 1, 3', 
      fr: 'Anvers: Voie 1, 3', 
      de: 'Antwerpen: Gleis 1, 3' 
    },
    content: { 
      nl: 'Elke 30 min • 1u20 reistijd', 
      fr: 'Chaque 30 min • 1h20 de trajet', 
      de: 'Alle 30 Min • 1h20 Fahrzeit' 
    },
    type: 'connection'
  },
  {
    id: 'facilities',
    icon: Utensils,
    iconColor: 'text-yellow-500',
    title: { 
      nl: 'Horeca & Winkels', 
      fr: 'Restauration & Boutiques', 
      de: 'Gastronomie & Geschäfte' 
    },
    content: { 
      nl: 'Hoofdhal, niveau 0', 
      fr: 'Hall principal, niveau 0', 
      de: 'Haupthalle, Ebene 0' 
    },
    type: 'service'
  },
  {
    id: 'wifi',
    icon: Wifi,
    iconColor: 'text-cyan-500',
    title: { 
      nl: 'Gratis WiFi', 
      fr: 'WiFi gratuit', 
      de: 'Kostenloses WLAN' 
    },
    content: { 
      nl: 'Netwerk: NMBS-Station', 
      fr: 'Réseau: SNCB-Gare', 
      de: 'Netzwerk: NMBS-Bahnhof' 
    },
    type: 'service'
  },
  {
    id: 'accessibility',
    icon: Accessibility,
    iconColor: 'text-indigo-500',
    title: { 
      nl: 'Toegankelijkheid', 
      fr: 'Accessibilité', 
      de: 'Barrierefreiheit' 
    },
    content: { 
      nl: 'Liften bij alle perrons', 
      fr: 'Ascenseurs à tous les quais', 
      de: 'Aufzüge an allen Bahnsteigen' 
    },
    type: 'service'
  },
  {
    id: 'emergency',
    icon: AlertTriangle,
    iconColor: 'text-red-500',
    title: { 
      nl: 'Nooduitgang', 
      fr: 'Sortie de secours', 
      de: 'Notausgang' 
    },
    content: { 
      nl: 'Aan beide uiteinden van elk perron', 
      fr: 'Aux deux extrémités de chaque quai', 
      de: 'An beiden Enden jedes Bahnsteigs' 
    },
    type: 'emergency'
  },
];

export function PassengerInfoScreen() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedLanguage, setSelectedLanguage] = useState<'nl' | 'fr' | 'de'>('nl');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto-cycle through languages every 8 seconds
  useEffect(() => {
    const languages: ('nl' | 'fr' | 'de')[] = ['nl', 'fr', 'de'];
    let currentIndex = 0;
    
    const languageCycle = setInterval(() => {
      currentIndex = (currentIndex + 1) % languages.length;
      setSelectedLanguage(languages[currentIndex]);
    }, 8000);
    
    return () => clearInterval(languageCycle);
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
      {/* Header with Language Selector */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-600 p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Info className="text-blue-100" size={24} />
            <div className="flex flex-col">
              <h2 className="text-white text-sm">Stationsinformatie</h2>
              <p className="text-blue-100 text-xs">Info Gare • Bahnhofsinformation</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-blue-100 text-sm">
            <Clock size={16} />
            <span className="tabular-nums">
              {currentTime.toLocaleTimeString('nl-BE', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>

        {/* Language Toggle - Visual, icon-based */}
        <div className="flex items-center gap-2 bg-white/10 rounded-lg p-1">
          {[
            { code: 'nl', label: 'NL', flag: '🇳🇱' },
            { code: 'fr', label: 'FR', flag: '🇫🇷' },
            { code: 'de', label: 'DE', flag: '🇩🇪' }
          ].map((lang) => (
            <button
              key={lang.code}
              onClick={() => setSelectedLanguage(lang.code as 'nl' | 'fr' | 'de')}
              className={`flex-1 px-2 py-1.5 rounded-md transition-all text-sm ${
                selectedLanguage === lang.code
                  ? 'bg-white text-blue-600 shadow-md'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              <span className="mr-1">{lang.flag}</span>
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {/* Info Cards Grid */}
      <div className="p-3 space-y-2 max-h-[520px] overflow-y-auto bg-slate-50">
        {/* Navigation Section */}
        <div className="mb-3">
          <div className="flex items-center gap-2 mb-2 px-2">
            <MapPin size={16} className="text-blue-600" />
            <h3 className="text-slate-700 text-sm">
              {selectedLanguage === 'nl' && 'Navigatie'}
              {selectedLanguage === 'fr' && 'Navigation'}
              {selectedLanguage === 'de' && 'Navigation'}
            </h3>
          </div>
          <div className="space-y-2">
            {infoSections.filter(s => s.type === 'navigation').map((section, index) => (
              <InfoCard key={section.id} section={section} language={selectedLanguage} delay={index * 0.05} />
            ))}
          </div>
        </div>

        {/* Connections Section */}
        <div className="mb-3">
          <div className="flex items-center gap-2 mb-2 px-2">
            <Train size={16} className="text-blue-600" />
            <h3 className="text-slate-700 text-sm">
              {selectedLanguage === 'nl' && 'Belangrijke Verbindingen'}
              {selectedLanguage === 'fr' && 'Connexions Importantes'}
              {selectedLanguage === 'de' && 'Wichtige Verbindungen'}
            </h3>
          </div>
          <div className="space-y-2">
            {infoSections.filter(s => s.type === 'connection').map((section, index) => (
              <InfoCard key={section.id} section={section} language={selectedLanguage} delay={0.1 + index * 0.05} />
            ))}
          </div>
        </div>

        {/* Services Section */}
        <div className="mb-3">
          <div className="flex items-center gap-2 mb-2 px-2">
            <ShoppingBag size={16} className="text-blue-600" />
            <h3 className="text-slate-700 text-sm">
              {selectedLanguage === 'nl' && 'Diensten & Faciliteiten'}
              {selectedLanguage === 'fr' && 'Services & Installations'}
              {selectedLanguage === 'de' && 'Dienste & Einrichtungen'}
            </h3>
          </div>
          <div className="space-y-2">
            {infoSections.filter(s => s.type === 'service').map((section, index) => (
              <InfoCard key={section.id} section={section} language={selectedLanguage} delay={0.2 + index * 0.05} />
            ))}
          </div>
        </div>

        {/* Emergency Section */}
        <div className="mb-3">
          <div className="flex items-center gap-2 mb-2 px-2">
            <AlertTriangle size={16} className="text-red-600" />
            <h3 className="text-slate-700 text-sm">
              {selectedLanguage === 'nl' && 'Noodinformatie'}
              {selectedLanguage === 'fr' && 'Informations d\'Urgence'}
              {selectedLanguage === 'de' && 'Notfallinformationen'}
            </h3>
          </div>
          <div className="space-y-2">
            {infoSections.filter(s => s.type === 'emergency').map((section, index) => (
              <InfoCard key={section.id} section={section} language={selectedLanguage} delay={0.3 + index * 0.05} />
            ))}
          </div>
        </div>
      </div>

      {/* Footer with Universal Icons */}
      <div className="bg-slate-100 p-3 border-t border-slate-200">
        <div className="flex items-center justify-around">
          <div className="flex flex-col items-center gap-1">
            <Accessibility size={20} className="text-blue-600" />
            <span className="text-slate-600 text-[10px]">
              {selectedLanguage === 'nl' && 'Toegankelijk'}
              {selectedLanguage === 'fr' && 'Accessible'}
              {selectedLanguage === 'de' && 'Barrierefrei'}
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Wifi size={20} className="text-blue-600" />
            <span className="text-slate-600 text-[10px]">WiFi</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Utensils size={20} className="text-blue-600" />
            <span className="text-slate-600 text-[10px]">
              {selectedLanguage === 'nl' && 'Horeca'}
              {selectedLanguage === 'fr' && 'Restauration'}
              {selectedLanguage === 'de' && 'Gastronomie'}
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Ticket size={20} className="text-blue-600" />
            <span className="text-slate-600 text-[10px]">
              {selectedLanguage === 'nl' && 'Tickets'}
              {selectedLanguage === 'fr' && 'Billets'}
              {selectedLanguage === 'de' && 'Fahrkarten'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ 
  section, 
  language, 
  delay 
}: { 
  section: InfoSection; 
  language: 'nl' | 'fr' | 'de'; 
  delay: number;
}) {
  const Icon = section.icon;
  
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'navigation':
        return 'bg-blue-50 border-blue-200';
      case 'connection':
        return 'bg-orange-50 border-orange-200';
      case 'service':
        return 'bg-green-50 border-green-200';
      case 'emergency':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-slate-50 border-slate-200';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className={`${getTypeColor(section.type)} border-2 rounded-lg p-3 hover:shadow-md transition-all cursor-pointer`}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center">
            <Icon className={section.iconColor} size={20} />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h4 className="text-slate-900 mb-1 truncate">
            {section.title[language]}
          </h4>
          <p className="text-slate-600 text-sm">
            {section.content[language]}
          </p>
        </div>

        {/* Arrow indicator for navigation items */}
        {section.type === 'navigation' && (
          <div className="flex-shrink-0">
            <ArrowRight className={section.iconColor} size={20} />
          </div>
        )}
      </div>
    </motion.div>
  );
}
