import { useState } from 'react';
import { DepartureBoardScreen } from './components/DepartureBoardScreen';
import { PlatformInfoScreen } from './components/PlatformInfoScreen';
import { PassengerInfoScreen } from './components/PassengerInfoScreen';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';

export default function App() {
  const [activeBoard, setActiveBoard] = useState('departure');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-300 via-slate-200 to-slate-300 flex items-center justify-center p-4">
      {/* iPhone 16 Device Frame */}
      <div className="relative">
        {/* iPhone Body */}
        <div className="relative bg-slate-950 rounded-[3.5rem] p-3 shadow-2xl">
          {/* Inner bezel */}
          <div className="relative bg-black rounded-[3rem] overflow-hidden">
            {/* Dynamic Island */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-50">
              <div className="bg-black rounded-full w-[126px] h-[37px] mt-2" />
            </div>

            {/* Screen Content */}
            <div className="relative w-[393px] h-[852px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-y-auto">
              {/* Status Bar */}
              <div className="sticky top-0 z-40 px-8 pt-3 pb-2 flex items-start justify-between text-white text-sm">
                <div className="flex items-center gap-1">
                  <span>9:41</span>
                </div>
                <div className="flex items-center gap-1.5 pt-1">
                  {/* Signal */}
                  <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
                    <rect width="3" height="5" rx="1" fill="white"/>
                    <rect x="5" y="2" width="3" height="8" rx="1" fill="white"/>
                    <rect x="10" y="1" width="3" height="9" rx="1" fill="white"/>
                    <rect x="15" y="0" width="3" height="12" rx="1" fill="white"/>
                  </svg>
                  {/* WiFi */}
                  <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
                    <path d="M9 12C9.82843 12 10.5 11.3284 10.5 10.5C10.5 9.67157 9.82843 9 9 9C8.17157 9 7.5 9.67157 7.5 10.5C7.5 11.3284 8.17157 12 9 12Z" fill="white"/>
                    <path d="M9 7.5C10.933 7.5 12.683 8.183 14 9.317L15.5 7.683C13.783 6.183 11.5 5.25 9 5.25C6.5 5.25 4.217 6.183 2.5 7.683L4 9.317C5.317 8.183 7.067 7.5 9 7.5Z" fill="white"/>
                    <path d="M9 3C12.183 3 15.05 4.25 17.167 6.25L18.5 4.75C16.017 2.417 12.683 1 9 1C5.317 1 1.983 2.417 -0.5 4.75L0.833 6.25C2.95 4.25 5.817 3 9 3Z" fill="white"/>
                  </svg>
                  {/* Battery */}
                  <svg width="27" height="13" viewBox="0 0 27 13" fill="none">
                    <rect x="0.5" y="0.5" width="21" height="11" rx="2.5" stroke="white" strokeOpacity="0.4"/>
                    <path d="M23 4V8C23.8047 7.66122 24.3284 6.87313 24.3284 6C24.3284 5.12687 23.8047 4.33878 23 4Z" fill="white" fillOpacity="0.4"/>
                    <rect x="2" y="2" width="18" height="8" rx="1.5" fill="white"/>
                  </svg>
                </div>
              </div>

              {/* Main Content */}
              <div className="px-4 pb-6">
                <div className="mb-4">
                  <h1 className="text-white text-center mb-2">Stationsschermen NMBS/SNCB</h1>
                  <p className="text-slate-400 text-center text-sm">Meertalige informatie voor alle reizigers</p>
                </div>

                {/* Board Selector */}
                <Tabs value={activeBoard} onValueChange={setActiveBoard} className="flex flex-col">
                  <TabsList className="mb-4 bg-slate-800/50 border border-slate-700">
                    <TabsTrigger value="departure" className="flex-1 text-xs text-white data-[state=active]:bg-blue-600">
                      Vertrek
                    </TabsTrigger>
                    <TabsTrigger value="platform" className="flex-1 text-xs text-white data-[state=active]:bg-orange-600">
                      Perron
                    </TabsTrigger>
                    <TabsTrigger value="info" className="flex-1 text-xs text-white data-[state=active]:bg-emerald-600">
                      Info
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="departure" className="mt-0">
                    <DepartureBoardScreen />
                  </TabsContent>

                  <TabsContent value="platform" className="mt-0">
                    <PlatformInfoScreen />
                  </TabsContent>

                  <TabsContent value="info" className="mt-0">
                    <PassengerInfoScreen />
                  </TabsContent>
                </Tabs>
              </div>

              {/* Home Indicator */}
              <div className="sticky bottom-0 flex justify-center pb-2">
                <div className="w-36 h-1.5 bg-white/30 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Side Buttons */}
        <div className="absolute -left-2 top-24 w-1 h-12 bg-slate-800 rounded-l-sm" />
        <div className="absolute -left-2 top-40 w-1 h-16 bg-slate-800 rounded-l-sm" />
        <div className="absolute -left-2 top-60 w-1 h-16 bg-slate-800 rounded-l-sm" />
        <div className="absolute -right-2 top-44 w-1 h-20 bg-slate-800 rounded-r-sm" />
      </div>
    </div>
  );
}