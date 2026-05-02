import React, { useState, useEffect, useRef } from 'react';
import { Camera, AlertTriangle, Shield, Map as MapIcon, Compass, ShoppingBag, Coffee, Calculator as CalcIcon, Fingerprint, Volume2, VolumeX } from 'lucide-react';
import gsap from 'gsap';

const Calculator = ({ onExit }) => {
  const [display, setDisplay] = useState('0');
  const [cCount, setCCount] = useState(0);

  const handlePress = (val) => {
    if (val === 'C') {
      setDisplay('0');
      if (cCount === 1) {
        onExit();
      } else {
        setCCount(1);
      }
    } else {
      setCCount(0);
      setDisplay(display === '0' ? val : display + val);
    }
  };

  const pad = ['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', 'C', '0', '=', '+'];

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-sm border border-gray-200">
        <div className="bg-gray-100 p-4 text-right text-3xl font-mono mb-4 rounded border-inner shadow-inner h-16 flex items-center justify-end">
          {display}
        </div>
        <div className="grid grid-cols-4 gap-3">
          {pad.map((k) => (
            <button
              key={k}
              onClick={() => handlePress(k)}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-4 rounded-lg text-xl transition-colors active:scale-95"
            >
              {k}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const Scanner = ({ risk }) => {
  const [scanning, setScanning] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setScanning((prev) => !prev);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass-panel p-4 rounded-xl flex flex-col relative overflow-hidden h-64 lg:h-full border border-[#00ffff]/30 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
      <div className="flex items-center justify-between mb-2 z-10">
        <h2 className="text-[#00ffff] font-bold text-lg flex items-center tracking-widest uppercase text-xs">
          <Camera className="w-4 h-4 mr-2" /> Tactical Scanner
        </h2>
        <span className="text-[10px] text-green-400 font-mono flex items-center">
          <span className="w-2 h-2 rounded-full bg-green-500 mr-1 animate-pulse"></span>
          LIVE DAA
        </span>
      </div>

      <div className="flex-1 relative flex items-center justify-center border border-[#00ffff]/20 rounded bg-black/60 overflow-hidden group">
        {/* Corner Brackets */}
        <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#00ffff] transition-all group-hover:scale-110"></div>
        <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#00ffff] transition-all group-hover:scale-110"></div>
        <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#00ffff] transition-all group-hover:scale-110"></div>
        <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#00ffff] transition-all group-hover:scale-110"></div>

        {/* Scan Line */}
        <div className="absolute w-full h-1 bg-[#00ffff]/80 shadow-[0_0_15px_#00ffff] z-20"
          style={{ top: scanning ? '95%' : '5%', transition: 'top 1.5s ease-in-out' }}></div>

        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-4 text-center pointer-events-none">
          <Fingerprint className={`w-16 h-16 mb-2 ${risk > 95 ? 'text-[#ff0000]/70 animate-ping' : 'text-[#00ffff]/30 animate-pulse'}`} />
          <div className="bg-black/90 px-3 py-1 rounded text-[#00ffff] text-[10px] font-mono mb-2 border border-[#00ffff]/30">
            TARGET: IDENTIFICATION // FAILED
          </div>
          <div className="bg-[#ff0000]/90 px-3 py-1.5 rounded text-white text-[11px] font-bold uppercase shadow-[0_0_10px_#ff0000] border border-red-400 border-dashed animate-pulse">
            "Machaaaa, this outfit is {risk}% risky... cut adichuru mame!"
          </div>
        </div>
      </div>
    </div>
  );
};

const TacticalMap = ({ isRaidActive }) => {
  const gridCells = Array.from({ length: 120 }); // 12x10 grid
  const bgJdRef = useRef(null);

  useEffect(() => {
    if (isRaidActive && bgJdRef.current) {
      // Zoom entry from 0.9 to 1.0 on load
      gsap.fromTo(bgJdRef.current, 
        { scale: 0.9, opacity: 0 },
        { scale: 1.0, opacity: 0.4, duration: 2, ease: "power2.out" }
      );
    }
  }, [isRaidActive]);
  
  return (
    <div className="glass-panel p-4 rounded-xl flex flex-col relative h-[400px] lg:h-full overflow-hidden border border-[#ff0000]/20 shadow-[0_0_20px_rgba(255,0,0,0.15)]">
      <div className="flex items-center justify-between mb-4 z-20">
        <h2 className="text-[#00ffff] font-bold text-lg flex items-center tracking-widest uppercase text-xs">
          <MapIcon className="w-4 h-4 mr-2" /> HOD Heatmap
        </h2>
        <span className="text-[10px] text-[#ff0000] font-mono flex items-center bg-red-500/10 px-2 py-0.5 rounded border border-red-500/30">
          <span className="w-2 h-2 rounded-full bg-[#ff0000] mr-2 animate-ping shadow-[0_0_5px_#ff0000]"></span>
          RAID ACTIVE
        </span>
      </div>

      <div className="flex-1 relative border border-[#ff0000]/30 rounded-lg overflow-hidden bg-[#0a0a0a] grid grid-cols-12 grid-rows-10 gap-[1px] p-[1px]">
         
         {/* Shadow Persona Watermark */}
         {isRaidActive && (
           <img 
             ref={bgJdRef}
             src="https://wallpapercave.com/wp/wp5956390.jpg" 
             alt="HOD Target" 
             className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[90%] w-auto opacity-0 filter brightness-[2.5] contrast-[1.2] grayscale z-0 pointer-events-none object-cover rounded-xl"
           />
         )}

         {gridCells.map((_, i) => {
            const row = Math.floor(i / 12);
            const col = i % 12;
            
            // Map Logic
            const isDanger = (row >= 4 && row <= 6) && (col >= 5 && col <= 7);
            const isExtreme = row === 5 && col === 6; // HOD Center
            const isLibrary = (row >= 7 && row <= 9) && (col >= 0 && col <= 2);
            const isCanteenRoute = (row >= 1 && row <= 3) && (col >= 8 && col <= 11);
            
            let bgStyle = 'bg-[#00ffff]/5';
            
            if (isExtreme) {
              bgStyle = 'bg-[#ff0000] shadow-[0_0_15px_#ff0000] animate-pulse';
            } else if (isDanger) {
              bgStyle = 'bg-[#ff0000]/60 animate-bounce delay-75';
            } else if (isLibrary) {
              bgStyle = 'bg-green-500/30';
            } else if (isCanteenRoute) {
              bgStyle = 'bg-yellow-500/40 animate-pulse';
            } else if (Math.random() > 0.85) {
              // Random ambient noise
              bgStyle = 'bg-[#00ffff]/20 transition-colors duration-[2000ms]';
            }

            return <div key={i} className={`relative z-10 w-full h-full ${bgStyle} rounded-[1px]`} />
         })}
         
         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,black_90%)] pointer-events-none z-20"></div>
         {/* Radar Sweep */}
         <div className="absolute z-20 top-1/2 left-1/2 w-[150%] h-[150%] border border-[#00ffff]/10 rounded-full animate-[spin_8s_linear_infinite]"
          style={{ transformOrigin: 'center center', translate: '-50% -50%', background: 'conic-gradient(from 0deg, transparent 80%, rgba(255, 0, 0, 0.15) 100%)' }}></div>
      </div>

      <div className="mt-3 flex gap-3 text-[9px] font-mono text-gray-500 justify-center font-bold uppercase tracking-wider">
        <span className="flex items-center"><span className="w-2 h-2 rounded bg-[#ff0000] mr-1 shadow-[0_0_5px_#ff0000]"></span>Danger Zone</span>
        <span className="flex items-center"><span className="w-2 h-2 rounded bg-yellow-500 mr-1"></span>Canteen Route</span>
        <span className="flex items-center"><span className="w-2 h-2 rounded bg-green-500 mr-1"></span>Safe Zone</span>
      </div>
    </div>
  );
};

const AlertsPanel = ({ risk }) => {
  const [alerts] = useState([
    { time: '10:45 AM', msg: 'Machaaa, signal light mathiri minnura! HOD near main gate.', type: 'danger' },
    { time: '10:42 AM', msg: 'Squad checking ID cards near A-Block.', type: 'warning' }
  ]);

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Probability of Bunking Widget */}
      <div className="glass-panel p-4 rounded-xl relative overflow-hidden bg-black/60 border border-[#00ffff]/30 shadow-[0_0_15px_rgba(0,255,255,0.05)]">
        <h3 className="text-[#00ffff] font-bold text-xs tracking-widest uppercase mb-2 flex items-center">
          <Shield className="w-4 h-4 mr-2" /> Bunk Success Rate
        </h3>
        <div className="flex items-baseline gap-2 mb-2">
          <div className="text-4xl font-black text-[#ff0000] drop-shadow-[0_0_8px_rgba(255,0,0,0.8)] tabular-nums tracking-tighter">
            {risk}%
          </div>
          <span className="text-[9px] text-gray-400 font-mono tracking-widest animate-pulse">RECOMMENDED</span>
        </div>
        <div className="w-full bg-black/80 h-2 rounded overflow-hidden border border-gray-800">
          <div className="bg-gradient-to-r from-yellow-500 to-[#ff0000] h-full shadow-[0_0_10px_#ff0000]" style={{ width: `${risk}%`, transition: 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)' }}></div>
        </div>
      </div>

      <div className="glass-panel-danger p-4 rounded-xl relative overflow-hidden flex-1 border border-red-500/20 flex flex-col">
        <h3 className="text-[#ff0000] font-bold text-xs tracking-widest uppercase mb-2 flex items-center drop-shadow-[0_0_5px_rgba(255,0,0,0.5)]">
          <AlertTriangle className="w-4 h-4 mr-2" /> Mame-Alerts
        </h3>
        
        {/* Vathi Wisdom Ticker */}
        <div className="w-full bg-black/50 border-y border-red-500/30 py-1.5 mb-3 overflow-hidden relative shadow-[inset_0_0_10px_rgba(255,0,0,0.2)]">
          <div className="whitespace-nowrap text-[9px] text-[#ffcc00] font-black uppercase tracking-[0.2em] animate-[marquee_30s_linear_infinite] inline-block">
            "Enna nanba... ready-ah?" &nbsp; | &nbsp; "Rules-ah break panrathu thaan namma rules!" &nbsp; | &nbsp; "Student power-ah kaatra time vanthuruchu."
          </div>
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(100%); }
              100% { transform: translateX(-100%); }
            }
          `}</style>
        </div>

        <ul className="space-y-3 font-mono text-[10px] flex-1 overflow-y-auto pr-1">
          {alerts.map((alert, i) => (
            <li key={i} className={`p-2 border-l-2 rounded-r shadow-sm ${alert.type === 'danger' ? 'bg-[#ff0000]/10 border-[#ff0000] text-red-100 shadow-[inset_2px_0_0_#ff0000]' : 'bg-yellow-500/10 border-yellow-500 text-yellow-100 shadow-[inset_2px_0_0_#eab308]'}`}>
              <span className="font-bold opacity-70 block mb-0.5">{alert.time}</span> 
              <span>{alert.msg}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="glass-panel p-3 rounded-xl border border-[#00ffff]/20">
        <h3 className="text-[#00ffff] font-bold text-[10px] tracking-widest uppercase mb-2 flex items-center">
          <Compass className="w-3 h-3 mr-1" /> Survival Kit
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <button className="bg-black/50 border border-[#00ffff]/30 py-2 px-1 rounded flex flex-col items-center hover:bg-[#00ffff]/10 active:scale-95 transition-all">
            <Compass className="text-[#00ffff] w-3 h-3 mb-1" />
            <span className="text-[7px] uppercase font-bold tracking-wider">Stealth GPS</span>
          </button>
          <button className="bg-black/50 border border-[#00ffff]/30 py-2 px-1 rounded flex flex-col items-center hover:bg-[#00ffff]/10 active:scale-95 transition-all">
            <ShoppingBag className="text-[#00ffff] w-3 h-3 mb-1" />
            <span className="text-[7px] uppercase font-bold tracking-wider">Swap Market</span>
          </button>
          <button className="col-span-2 bg-gradient-to-r from-yellow-500/20 to-[#00ffff]/10 border border-yellow-500/30 p-2 rounded flex items-center justify-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all">
            <Coffee className="text-yellow-400 w-3 h-3 animate-bounce" />
            <span className="text-[8px] uppercase font-bold text-yellow-200 tracking-wider">
              Samosa-Tactics <span className="bg-yellow-500 text-black px-1 rounded ml-1 font-black shadow-[0_0_5px_yellow]">-10% OFF</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

function App() {
  const [panicMode, setPanicMode] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isRaidActive, setIsRaidActive] = useState(false);
  const [risk, setRisk] = useState(90);
  const [bgm, setBgm] = useState(false);

  const titleRef = useRef(null);
  const jdRef = useRef(null);
  const audioRef = useRef(null);

  // Audio Engine Hook
  useEffect(() => {
    if (audioRef.current) {
      if (bgm) {
        audioRef.current.play().catch(e => console.log("Audio play failed: ", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [bgm]);

  // Dynamic Risk Generator (Only when active)
  useEffect(() => {
    if (!isRaidActive) return;
    const interval = setInterval(() => {
      setRisk(Math.floor(Math.random() * (98 - 85 + 1)) + 85);
    }, 3000);
    return () => clearInterval(interval);
  }, [isRaidActive]);

  // GSAP Entry Effects
  useEffect(() => {
    if (activeTab === 'dashboard' && isRaidActive) {

      
      // The GSAP Entry: Slam down from top using gsap.from
      if (titleRef.current) {
        gsap.from(titleRef.current, {
          y: -500,
          scale: 2.5,
          opacity: 0,
          rotation: 15, // Adds that chaotic LCU angle
          duration: 1.2,
          ease: "bounce.out", // Natural heavy slam and physical shake/bounce
          clearProps: "all"
        });
      }
    }
  }, [activeTab, isRaidActive]);

  // The 'Ultra' Panic Logic
  const handlePanic = () => {
    // 1. Immediate Silence
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    // 2. Erase Traces & Suspend State
    setIsRaidActive(false);
    setBgm(false);
    // 3. Force Safe View
    setPanicMode(true);
  };

  const handleInitialize = () => {
    setIsRaidActive(true);
    setBgm(true);
  };

  if (panicMode) {
    // Zero trace of the dashboard.
    return <Calculator onExit={() => setPanicMode(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white relative flex font-sans overflow-hidden selection:bg-[#00ffff]/30">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.03)_0%,rgba(0,0,0,1)_100%)] z-0 pointer-events-none"></div>

      {/* --- SIDEBAR --- */}
      <aside className="relative z-20 w-20 md:w-64 border-r border-[#00ffff]/20 bg-black/80 backdrop-blur-md flex flex-col p-4 shadow-[4px_0_24px_rgba(0,0,0,0.8)]">
        <div className="mb-10 text-center md:text-left mt-2 relative">
          <h1 className="hidden md:block text-2xl font-black text-[#00ffff] italic tracking-tighter drop-shadow-[0_0_8px_rgba(0,255,255,0.5)]">
            VATHI OS <span className="text-[#ff0000] text-sm animate-pulse tracking-widest block mt-1">v2.0</span>
          </h1>
          <div className="md:hidden font-black text-[#00ffff] text-2xl drop-shadow-[0_0_8px_rgba(0,255,255,0.5)]">V</div>
          <div className="absolute -left-4 top-0 w-1 h-full bg-[#00ffff]/50 shadow-[0_0_10px_#00ffff]"></div>
        </div>

        <nav className="flex flex-col gap-3">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-4 p-3 rounded-lg transition-all border ${activeTab === 'dashboard' ? 'bg-[#00ffff]/10 border-[#00ffff]/40 text-[#00ffff] shadow-[0_0_15px_rgba(0,255,255,0.1)]' : 'border-transparent text-gray-500 hover:text-white hover:bg-white/5'}`}
          >
            <MapIcon size={20} className={activeTab === 'dashboard' ? "animate-pulse" : ""} />
            <span className="hidden md:block font-bold uppercase text-xs tracking-wider">Tactical Map</span>
          </button>

          <button
            onClick={() => setActiveTab('finance')}
            className={`flex items-center gap-4 p-3 rounded-lg transition-all border ${activeTab === 'finance' ? 'bg-[#00ffff]/10 border-[#00ffff]/40 text-[#00ffff] shadow-[0_0_15px_rgba(0,255,255,0.1)]' : 'border-transparent text-gray-500 hover:text-white hover:bg-white/5'}`}
          >
            <ShoppingBag size={20} />
            <span className="hidden md:block font-bold uppercase text-xs tracking-wider">Samosa Finance</span>
          </button>
        </nav>



        <div className="mt-auto">
          <button
            onClick={handlePanic}
            className="w-full flex items-center justify-center md:justify-start gap-4 p-3 rounded-lg bg-red-500/10 border border-red-500/50 text-red-500 hover:bg-red-500/20 hover:border-red-500 hover:shadow-[0_0_15px_rgba(255,0,0,0.3)] transition-all group"
          >
            <CalcIcon size={20} className="group-hover:animate-bounce" />
            <span className="hidden md:block font-black uppercase text-xs tracking-widest">PANIC BUTTON</span>
          </button>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <div className="relative z-10 flex flex-col flex-1 h-screen p-4 md:p-6 overflow-hidden">

        {/* Header */}
        <header className="flex items-center justify-between mb-6 border-b border-[#00ffff]/20 pb-4 relative z-10">
          <div className="overflow-visible">
            {activeTab === 'dashboard' ? (
              <h2 ref={titleRef} className={`transition-all duration-300 text-2xl md:text-4xl font-black tracking-tighter uppercase italic origin-left ${!isRaidActive ? 'text-gray-500' : risk > 93 ? 'text-[#ffcc00] drop-shadow-[0_0_15px_#ff0000] scale-105' : 'text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]'}`}>
                <span className={`${!isRaidActive ? 'text-gray-600' : risk > 93 ? 'text-white' : 'text-[#ff0000]'}`}>VATHI-RAID-UH</span> DAA!!!
              </h2>
            ) : (
              <h2 className="text-xl md:text-2xl font-black tracking-tighter text-white uppercase italic">
                REVENUE ANALYTICS
              </h2>
            )}
            <p className="text-[8px] md:text-[10px] tracking-[0.4em] font-light uppercase mt-1 text-[#00ffff]">
              STATUS: {!isRaidActive && activeTab === 'dashboard' ? <span className="text-gray-500">SYSTEM STANDBY</span> : activeTab === 'dashboard' ? <span className="text-[#ff0000] font-bold animate-pulse">RAID ACTIVE</span> : 'BUDGET CRITICAL'}
            </p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setBgm(!bgm)}
              className={`hidden md:flex items-center justify-center w-12 h-12 rounded-full border bg-black/50 transition-all ${bgm ? 'border-red-500/50 text-red-500 shadow-[0_0_15px_rgba(255,0,0,0.3)] animate-pulse' : 'border-[#00ffff]/30 text-[#00ffff] shadow-[0_0_15px_rgba(0,255,255,0.1)]'}`}
              title="Toggle Raid BGM"
            >
              {bgm ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
            <div className={`hidden md:flex items-center justify-center w-12 h-12 rounded-full border border-[#00ffff]/30 bg-black/50 transition-all ${isRaidActive ? 'shadow-[0_0_15px_rgba(255,0,0,0.6)] border-red-500 text-red-500 animate-pulse' : 'shadow-[0_0_15px_rgba(0,255,255,0.1)] text-[#00ffff]'}`}>
              <Camera className="w-5 h-5" />
            </div>
          </div>
        </header>

        {/* Dynamic Content Switching */}
        <main className="flex-1 overflow-y-auto pr-2 relative">
          {activeTab === 'dashboard' && !isRaidActive ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center z-50">
               <button 
                  onClick={handleInitialize}
                  className="bg-red-500/10 text-[#ff0000] border-2 border-[#ff0000] px-10 py-5 text-2xl font-black uppercase tracking-[0.3em] hover:bg-[#ff0000]/20 hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(255,0,0,0.5)] rounded-lg backdrop-blur-sm group flex flex-col items-center gap-2"
               >
                 <span className="drop-shadow-[0_0_10px_#ff0000]">Initialize Raid</span>
                 <span className="text-[9px] text-[#ffcc00] tracking-widest font-mono">ENGAGE TRACKING NETWORK</span>
               </button>
            </div>
          ) : null}

          <div className={`transition-all duration-1000 ${!isRaidActive && activeTab === 'dashboard' ? 'opacity-10 blur-xl pointer-events-none' : 'opacity-100 blur-0'} h-full`}>
            {activeTab === 'dashboard' ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-full pb-10 lg:pb-0">
                <section className="lg:col-span-3">
                  <Scanner risk={risk} />
                </section>
                <section className="lg:col-span-6 h-[400px] lg:h-full">
                  <TacticalMap isRaidActive={isRaidActive} />
                </section>
                <section className="lg:col-span-3">
                  <AlertsPanel risk={risk} />
                </section>
              </div>
            ) : (
                <div className="glass-panel p-8 rounded-2xl border border-[#00ffff]/30 bg-black/60 h-full flex flex-col items-center justify-center relative shadow-[0_0_40px_rgba(0,255,255,0.05)]">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00ffff] to-transparent opacity-50"></div>
                  <h3 className="text-[#00ffff] text-3xl font-black mb-4 uppercase tracking-tighter italic">Samosa Budget Tracker</h3>
                  <div className="text-6xl font-mono mb-8 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                    ₹ <span className="text-yellow-500">42,500</span>.00
                  </div>
                  <p className="text-gray-400 font-mono text-sm max-w-md text-center leading-relaxed">
                    Machaaaa, this is where we track the "tea and snacks" fund. Currently <span className="text-[#ff0000] font-bold">12.5%</span> higher than last semester due to heavy raid cuts!
                  </p>
                  
                  <div className="mt-8 flex gap-4">
                    <button className="bg-yellow-500/20 text-yellow-500 border border-yellow-500/50 px-6 py-2 rounded font-bold uppercase text-xs hover:bg-yellow-500 hover:text-black transition-all">
                      Add Funds
                    </button>
                    <button className="bg-transparent text-gray-400 border border-gray-600 px-6 py-2 rounded font-bold uppercase text-xs hover:text-white transition-all">
                      View History
                    </button>
                  </div>
                </div>
            )}
          </div>
        </main>
      </div>
      
      {/* Target strictly Vaathi Raid.mp3 */}
      <audio ref={audioRef} src="/Vaathi Raid.mp3" loop />
    </div>
  );
}

export default App;