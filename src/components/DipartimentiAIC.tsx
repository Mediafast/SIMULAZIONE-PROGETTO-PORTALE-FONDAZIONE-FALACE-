/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  Palette, 
  Box, 
  Cpu, 
  Book, 
  Clapperboard, 
  Music, 
  Lightbulb, 
  Heart,
  Download,
  RotateCw,
  Play,
  Pause,
  Sliders,
  Sparkles,
  Eye,
  Check,
  Shield,
  Zap,
  Volume2
} from 'lucide-react';

// Sezione D: Letteratura / Saggistica Extracts
const LITERARY_EXTRACTS = [
  {
    title: "Il Sincronismo Creativo - Teoria della Mente Sincrona",
    author: "Dott. Luca Falace (2026)",
    text: "Il Sincronismo Creativo non è una semplice teoria estetica, bensì un protocollo biologico e neuronale che allinea l'emisfero destro dell'intuizione artistica con l'emisfero sinistro della razionalità scientifica. Quando l'uomo crea in stato di sincronismo, il vuoto digitale delle intelligenze artificiali non può emularne la vibrazione profonda. L'architettura esagonale della coscienza funge da scudo contro l'alienazione tecnologica, ancorando la paternità delle opere alla matrice biologica dell'anima."
  },
  {
    title: "Brevetti Ecologici per l'Evoluzione Umana",
    author: "Dott. Luca Falace (2026)",
    text: "La tecnologia deve servire l'evoluzione spirituale e fisica dell'individuo, non la sua sottomissione economica. I sistemi di accumulo 'Geniusom' e la tuta eco-termodinamica nascono dall'osservazione della natura: le maree, l'irraggiamento solare perpendicolare e le polarità magnetiche terrestri. Essi non consumano la biosfera, ma vi si innestano in perfetto equilibrio biocompatibile, fornendo energia ad impatto zero."
  },
  {
    title: "Sinfonia delle Cellule - Oltre la Musicoterapia",
    author: "Dott. Luca Falace (2026)",
    text: "Ogni cellula del corpo umano risuona a frequenze specifiche. Il disordine organico si traduce in una disarmonia di toni. Attraverso l'uso mirato di frequenze biologiche fondamentali, come i 528Hz della riparazione genetica e i 432Hz dell'accordo cosmico naturale, possiamo stimolare i processi autoguaritivi della biologia molecolare, riportando il tempio corporeo a una corretta accordatura con l'universo."
  }
];

// Sezione H: Yoga Postures
const YOGA_POSTURES = [
  { name: "Tadasana (Montagna)", desc: "Migliora la postura, la concentrazione e allinea la colonna. Inspira profondamente mantenendo i piedi saldi e le mani tese al cielo.", benefit: "Allineamento bioenergetico" },
  { name: "Vrikshasana (Albero)", desc: "Sviluppa l'equilibrio neuromuscolare e la stabilità mentale. Appoggia la pianta del piede sulla coscia interna opposta.", benefit: "Sincronismo emisfero destro-sinistro" },
  { name: "Bhujangasana (Cobra)", desc: "Espande il torace migliorando la respirazione diaframmatica. Ottimo per rilassare il sistema nervoso simpatico.", benefit: "Apertura polmonare e cardiaca" }
];

export default function DipartimentiAIC() {
  const [activeTab, setActiveTab] = useState<'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H'>('A');

  // Audio Context Ref for Synthesizer & Sound Therapy
  const audioCtxRef = useRef<AudioContext | null>(null);

  const initAudioCtx = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  // Sound generator helper
  const playTone = (frequency: number, type: OscillatorType = 'sine', duration = 0.5) => {
    try {
      initAudioCtx();
      if (!audioCtxRef.current) return;

      const osc = audioCtxRef.current.createOscillator();
      const gain = audioCtxRef.current.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, audioCtxRef.current.currentTime);

      gain.gain.setValueAtTime(0.15, audioCtxRef.current.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtxRef.current.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtxRef.current.destination);

      osc.start();
      osc.stop(audioCtxRef.current.currentTime + duration);
    } catch (e) {
      console.warn("Audio non disponibile o bloccato dalle policy del browser", e);
    }
  };

  // Toggle sub-state managers
  // SECTION A: Canvas States
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushColor, setBrushColor] = useState('#2563EB');
  const [brushSize, setBrushSize] = useState(5);
  const [isCanvasCertified, setIsCanvasCertified] = useState(false);
  const [certCode, setCertCode] = useState('');
  const [retroFilter, setRetroFilter] = useState('none');

  useEffect(() => {
    if (activeTab === 'A' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
  }, [activeTab]);

  const startDraw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = brushColor;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDraw = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      setIsCanvasCertified(false);
      setCertCode('');
    }
  };

  const certifyCanvas = () => {
    setIsCanvasCertified(true);
    const code = `AIC-PRI-A${Math.floor(100000 + Math.random() * 900000)}`;
    setCertCode(code);
    playTone(880, 'sine', 0.4); // feedback beep
  };

  // SECTION B: Sculpture Cube States
  const [rotX, setRotX] = useState(25);
  const [rotY, setRotY] = useState(45);
  const [extrusion, setExtrusion] = useState(130);
  const [lighting, setLighting] = useState(45);

  // SECTION C: Design & AI Generative States
  const [aiPrompt, setAiPrompt] = useState('Tuta Eco-Termodinamica integrata con sensori di regolarità cellulare');
  const [aiStyle, setAiStyle] = useState('Schema Energetico');
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<{title: string, spec: string, desc: string} | null>(null);

  const triggerAiGeneration = () => {
    setIsAiGenerating(true);
    playTone(660, 'sine', 0.1);
    setTimeout(() => {
      playTone(880, 'sine', 0.25);
      setIsAiGenerating(false);
      setGeneratedResult({
        title: `Progetto ${aiStyle}: ${aiPrompt}`,
        spec: `CODICE BREVETTO RIGISTRATO: AIC-REG-C${Math.floor(200000 + Math.random() * 700000)} | ANNO 2026`,
        desc: `Inquadrato nel Sincronismo Creativo. Configurato con l'ausilio di calcoli computazionali termodinamici. Assicura il perfetto bilanciamento termico adattando il fattore di assorbimento solare in base alle pulsazioni biosintoniche dell'utente.`
      });
    }, 2000);
  };

  // SECTION D: Library Reader States
  const [activeExtract, setActiveExtract] = useState(0);
  const [libraryTextScale, setLibraryTextScale] = useState<number>(14);
  const [readerTheme, setReaderTheme] = useState<'light' | 'sepia' | 'dark'>('sepia');

  // SECTION E: Film & Theatre Director States
  const [directorFeed, setDirectorFeed] = useState<'A' | 'B' | 'C'>('A');
  const [stageLight, setStageLight] = useState<'warm' | 'cosmic' | 'dawn' | 'spotlight'>('warm');
  const [isPlayingChoreography, setIsPlayingChoreography] = useState(false);
  const [choreographyStep, setChoreographyStep] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlayingChoreography) {
      interval = setInterval(() => {
        setChoreographyStep(prev => (prev + 1) % 4);
      }, 700);
    }
    return () => clearInterval(interval);
  }, [isPlayingChoreography]);

  // SECTION F: Synthesizer States
  const [waveType, setWaveType] = useState<OscillatorType>('sine');
  const [vibratoSpeed, setVibratoSpeed] = useState(5);
  const [currentSynthNote, setCurrentSynthNote] = useState<string | null>(null);

  const pianoNotes = [
    { label: "DO", freq: 261.63 },
    { label: "RE", freq: 293.66 },
    { label: "MI", freq: 329.63 },
    { label: "FA", freq: 349.23 },
    { label: "SOL", freq: 392.00 },
    { label: "LA", freq: 440.00 },
    { label: "SI", freq: 493.88 },
    { label: "DO²", freq: 523.25 }
  ];

  const playSynthesizer = (noteLabel: string, freq: number) => {
    setCurrentSynthNote(noteLabel);
    playTone(freq, waveType, 0.6);
    setTimeout(() => {
      setCurrentSynthNote(null);
    }, 600);
  };

  // SECTION G: Invention Blueprint States
  const [activeInvention, setActiveInvention] = useState<'suit' | 'geniusom'>('suit');
  const [ecoSuitTemp, setEcoSuitTemp] = useState(36.5);
  const [ecoSuitPulse, setEcoSuitPulse] = useState(72);
  const [geniusomCharge, setGeniusomCharge] = useState(84);
  const [isRegulating, setIsRegulating] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (activeInvention === 'suit') {
      timer = setInterval(() => {
        setEcoSuitPulse(prev => prev + (Math.random() > 0.5 ? 1 : -1));
        if (isRegulating) {
          setEcoSuitTemp(prev => {
            const diff = 36.5 - prev;
            return prev + diff * 0.15;
          });
        } else {
          setEcoSuitTemp(prev => prev + (Math.random() > 0.5 ? 0.05 : -0.05));
        }
      }, 1000);
    } else {
      timer = setInterval(() => {
        setGeniusomCharge(prev => {
          if (prev >= 100) return 90;
          return prev + 1;
        });
      }, 3000);
    }
    return () => clearInterval(timer);
  }, [activeInvention, isRegulating]);

  // SECTION H: Wellness States
  const [breathingPhase, setBreathingPhase] = useState<'inspira' | 'trattieni' | 'espira'>('inspira');
  const [breathingCounter, setBreathingCounter] = useState(4);
  const [selectedTherapyColor, setSelectedTherapyColor] = useState('#E0F2FE');
  const [isSoundTherapyPlaying, setIsSoundTherapyPlaying] = useState(false);
  const therapyFreqRef = useRef<number>(528);

  // Breathing Loop
  useEffect(() => {
    const timer = setInterval(() => {
      setBreathingCounter(prev => {
        if (prev <= 1) {
          if (breathingPhase === 'inspira') {
            playTone(528, 'sine', 0.2); // chime tone
            setBreathingPhase('trattieni');
            return 4;
          } else if (breathingPhase === 'trattieni') {
            setBreathingPhase('espira');
            return 4;
          } else {
            setBreathingPhase('inspira');
            return 4;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [breathingPhase]);

  // Cromoterapia Active audio generator
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const toggleSoundTherapy = (freq: number) => {
    try {
      initAudioCtx();
      if (!audioCtxRef.current) return;

      therapyFreqRef.current = freq;

      if (isSoundTherapyPlaying) {
        // Stop current
        if (oscRef.current) {
          oscRef.current.stop();
          oscRef.current.disconnect();
          oscRef.current = null;
        }
        setIsSoundTherapyPlaying(false);
      } else {
        // Start oscillator
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, audioCtxRef.current.currentTime);
        gain.gain.setValueAtTime(0.08, audioCtxRef.current.currentTime);

        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);

        osc.start();
        oscRef.current = osc;
        gainRef.current = gain;
        setIsSoundTherapyPlaying(true);
      }
    } catch (e) {
      console.warn(e);
    }
  };

  useEffect(() => {
    if (isSoundTherapyPlaying && oscRef.current && audioCtxRef.current) {
      oscRef.current.frequency.setValueAtTime(therapyFreqRef.current, audioCtxRef.current.currentTime);
    }
  }, [selectedTherapyColor, isSoundTherapyPlaying]);

  // Clean oscillators on component unmount
  useEffect(() => {
    return () => {
      if (oscRef.current) {
        try {
          oscRef.current.stop();
        } catch (e) {}
      }
    };
  }, []);

  const changeTherapyAura = (channel: {color: string, freq: number, name: string}) => {
    setSelectedTherapyColor(channel.color);
    if (isSoundTherapyPlaying) {
      toggleSoundTherapy(therapyFreqRef.current); // Stop
      toggleSoundTherapy(channel.freq); // Start with new freq
    } else {
      therapyFreqRef.current = channel.freq;
      toggleSoundTherapy(channel.freq); // Start directly
    }
  };

  return (
    <div className="space-y-10 max-w-6xl mx-auto py-2" id="departments-workspace">
      
      {/* HEADER CARD */}
      <div className="text-center space-y-4">
        <span className="px-3.5 py-1.5 bg-yellow-50 text-yellow-700 border border-yellow-200 text-xs rounded-full font-mono uppercase tracking-widest font-black inline-block">
          Laboratorio Interattivo delle Arti & Scienze
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-medium text-slate-900 tracking-tight font-black leading-tight">
          Esempio di Alcune Categorie delle Sezioni Statutarie
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-sm leading-relaxed font-sans">
          Scopri alcuni esempi di categorie delle Attività Intellettive Creative (AIC) della Fondazione Falace. Utilizza i simulatori integrati, il sintetizzatore audio, i piani termofisici ed i moduli di certificazione temporale.
        </p>
      </div>

      {/* DEPARTMENT SELECTOR GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3" id="department-tab-selectors">
        {(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] as const).map((letter) => {
          let name = '';
          let icon = null;
          let color = '';

          switch (letter) {
            case 'A': name = 'A: Pittura & Foto'; icon = <Palette size={16} />; color = 'hover:border-blue-500 active:bg-blue-50'; break;
            case 'B': name = 'B: Scultura 3D'; icon = <Box size={16} />; color = 'hover:border-purple-500 active:bg-purple-50'; break;
            case 'C': name = 'C: Design & AI'; icon = <Cpu size={16} />; color = 'hover:border-amber-500 active:bg-amber-50'; break;
            case 'D': name = 'D: Scrittura'; icon = <Book size={16} />; color = 'hover:border-emerald-500 active:bg-emerald-50'; break;
            case 'E': name = 'E: Spettacolo'; icon = <Clapperboard size={16} />; color = 'hover:border-rose-500 active:bg-rose-50'; break;
            case 'F': name = 'F: Musica Synth'; icon = <Music size={16} />; color = 'hover:border-indigo-500 active:bg-indigo-50'; break;
            case 'G': name = 'G: Invenzioni'; icon = <Lightbulb size={16} />; color = 'hover:border-yellow-600 active:bg-yellow-50'; break;
            case 'H': name = 'H: Benessere'; icon = <Heart size={16} />; color = 'hover:border-pink-500 active:bg-pink-50'; break;
          }

          const isActive = activeTab === letter;

          return (
            <button
              key={letter}
              onClick={() => {
                setActiveTab(letter);
                playTone(isActive ? 330 : 440, 'sine', 0.08);
              }}
              className={`p-3.5 border rounded-2xl flex flex-col items-center justify-center gap-2 transition-all cursor-pointer text-center group ${
                isActive 
                  ? 'bg-slate-900 border-slate-900 text-white shadow-md scale-[1.02]' 
                  : `bg-white border-slate-200 text-slate-600 ${color}`
              }`}
            >
              <div className={`p-1.5 rounded-xl transition-all ${isActive ? 'bg-white/10 text-white' : 'bg-slate-50 text-slate-500 group-hover:text-slate-800'}`}>
                {icon}
              </div>
              <span className="text-[10px] font-mono font-bold tracking-wide select-none leading-none">
                {name}
              </span>
            </button>
          );
        })}
      </div>

      {/* CORE WORKSPACE INTERACTIVE BOX */}
      <div className="bg-white border border-slate-200 rounded-[2.5rem] p-6 sm:p-10 shadow-sm min-h-[450px]" id="department-interactive-hub">
        
        {/* ==================== SEZIONE A: ART & PHOTO DRAWING BOARD ==================== */}
        {activeTab === 'A' && (
          <div className="space-y-6 animate-fadeIn text-left">
            <div className="border-b border-slate-150 pb-4">
              <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-mono font-bold rounded">Sezione A1-A2-A3</span>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mt-1">
                Laboratorio di Arte Figurativa, Pittura e Fotografia
              </h2>
              <p className="text-xs text-slate-500 font-sans mt-1">
                Sperimenta il cavalletto di disegno digitale. Applica i filtri fotografici in tempo reale alle tue creazioni e sigillale con data certa AIC.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Controls and Drawing Area */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 p-3 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
                  
                  {/* Color Pickers */}
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-slate-500">Colore:</span>
                    <div className="flex gap-1">
                      {['#2563EB', '#10B981', '#F59E0B', '#EF4444', '#1E293B', '#EC4899'].map((c) => (
                        <button
                          key={c}
                          onClick={() => setBrushColor(c)}
                          style={{ backgroundColor: c }}
                          className={`w-5 h-5 rounded-full border transition-all cursor-pointer ${brushColor === c ? 'ring-2 ring-slate-900 border-white' : 'border-transparent'}`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Size brush */}
                  <div className="flex items-center gap-2 font-mono text-[10px] font-bold text-slate-500">
                    <span>Tratto:</span>
                    <input 
                      type="range" 
                      min="1" 
                      max="20" 
                      value={brushSize} 
                      onChange={(e) => setBrushSize(parseInt(e.target.value))}
                      className="w-20 cursor-pointer h-1 bg-slate-200 rounded-lg appearance-none"
                    />
                    <span>{brushSize}px</span>
                  </div>

                  {/* Retro Filters */}
                  <div className="flex items-center gap-2 font-mono text-[10px] font-bold text-slate-500">
                    <span>Filtro Foto:</span>
                    <select
                      value={retroFilter}
                      onChange={(e) => setRetroFilter(e.target.value)}
                      className="bg-white border border-slate-250 p-1 rounded font-sans text-[10px] font-bold"
                    >
                      <option value="none">Standard</option>
                      <option value="grayscale(100%)">Bacheca Grigia (Retro)</option>
                      <option value="sepia(80%)">Sincronismo Caldo</option>
                      <option value="contrast(140%) filter hue-rotate(15deg)">Espressionista</option>
                    </select>
                  </div>

                </div>

                {/* Draw Canvas */}
                <div className="border border-slate-200 rounded-3xl overflow-hidden shadow-inner bg-slate-100 relative">
                  <canvas
                    ref={canvasRef}
                    width={640}
                    height={380}
                    onMouseDown={startDraw}
                    onMouseMove={draw}
                    onMouseUp={stopDraw}
                    onMouseLeave={stopDraw}
                    onTouchStart={startDraw}
                    onTouchMove={draw}
                    onTouchEnd={stopDraw}
                    style={{ filter: retroFilter }}
                    className="w-full max-w-full h-[320px] bg-white cursor-crosshair block"
                  />
                  
                  {isCanvasCertified && (
                    <div className="absolute top-4 left-4 bg-emerald-600/90 text-white font-mono text-[9px] px-3 py-1.5 rounded-lg border border-emerald-400 flex items-center gap-1.5 backdrop-blur-xs select-none">
                      <Shield size={10} />
                      <span>SIGILLO PRI AIC CERTIFICATO: {certCode}</span>
                    </div>
                  )}
                </div>

                {/* Canvas operational Buttons */}
                <div className="flex flex-wrap gap-2.5">
                  <button
                    onClick={clearCanvas}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold font-mono text-[10px] rounded-xl transition-all cursor-pointer"
                  >
                    Resetta Tela
                  </button>
                  <button
                    onClick={certifyCanvas}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold font-mono text-[10px] rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Shield size={12} className="text-yellow-400" />
                    Applica Certificazione con Data Certa
                  </button>
                </div>

              </div>

              {/* Informative Side Bar */}
              <div className="lg:col-span-4 p-5 bg-slate-50 border border-slate-200 rounded-3xl space-y-4">
                <h4 className="font-mono text-xs font-black tracking-wider text-slate-800 uppercase">
                  Requisito Statutario A1 - A2 - A3
                </h4>
                <div className="space-y-3 font-sans text-xs text-slate-600 leading-relaxed">
                  <p>
                    I disegni manuali, le tempere e le fotografie d'arte, una volta immessi sulla bacheca scientifica, acquisiscono un <strong>visto temporale di pre-salvaguardia</strong> dall'allineamento artificiale.
                  </p>
                  <p>
                    Usa questa lavagna digitale per abbozzare i tuoi studi di sincronismo d'autore, oppure simula un caricamento fotografico d'archivio applicando filtri cromatici correttivi.
                  </p>
                  <div className="p-3.5 bg-yellow-50 rounded-xl border border-yellow-200/60 font-mono text-[10.5px] text-yellow-800 space-y-1">
                    <span className="font-bold">Priorità d'Ingegno</span>
                    <p className="leading-tight font-sans">Ogni tracciato inserito genera byte strutturati calcolabili per l'attribuzione della paternità intellettuale d'arte.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==================== SEZIONE B: SCULPTURE 3D ENGINE ==================== */}
        {activeTab === 'B' && (
          <div className="space-y-6 animate-fadeIn text-left">
            <div className="border-b border-slate-150 pb-4">
              <span className="px-2.5 py-0.5 bg-purple-50 text-purple-700 text-[10px] font-mono font-bold rounded">Sezione B1-B2</span>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mt-1">
                Modulatore di Scultura Multidimensionale
              </h2>
              <p className="text-xs text-slate-500 font-sans mt-1">
                Visualizza, ruota e rimodula i volumi geometrici strutturati della scultura del Sincronismo Creativo.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Sliders Control panel */}
              <div className="lg:col-span-4 p-6 bg-slate-50 border border-slate-200 rounded-3xl space-y-5">
                <h3 className="font-mono text-[11px] font-black text-slate-800 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-slate-250/60">
                  <Sliders size={14} className="text-purple-600" />
                  Parametri Dimensionali
                </h3>

                {/* Rotazione Y */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-mono font-bold text-slate-650">
                    <span>Rotazione Orizzontale (Y):</span>
                    <span>{rotY}°</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="360" 
                    value={rotY} 
                    onChange={(e) => setRotY(parseInt(e.target.value))} 
                    className="w-full h-1 bg-slate-250 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Rotazione X */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-mono font-bold text-slate-650">
                    <span>Rotazione Verticale (X):</span>
                    <span>{rotX}°</span>
                  </div>
                  <input 
                    type="range" 
                    min="-90" 
                    max="90" 
                    value={rotX} 
                    onChange={(e) => setRotX(parseInt(e.target.value))} 
                    className="w-full h-1 bg-slate-250 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Profondità / Estrusione */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-mono font-bold text-slate-650">
                    <span>Fattore d'Estrusione:</span>
                    <span>{extrusion}px</span>
                  </div>
                  <input 
                    type="range" 
                    min="50" 
                    max="200" 
                    value={extrusion} 
                    onChange={(e) => setExtrusion(parseInt(e.target.value))} 
                    className="w-full h-1 bg-slate-250 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Shadow Lighting */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-mono font-bold text-slate-650">
                    <span>Angolo Illuminazione:</span>
                    <span>{lighting}°</span>
                  </div>
                  <input 
                    type="range" 
                    min="0" 
                    max="180" 
                    value={lighting} 
                    onChange={(e) => {
                      setLighting(parseInt(e.target.value));
                      playTone(200 + parseInt(e.target.value) * 1.5, 'sine', 0.05);
                    }} 
                    className="w-full h-1 bg-slate-250 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Reset button */}
                <button
                  onClick={() => {
                    setRotX(25);
                    setRotY(45);
                    setExtrusion(130);
                    setLighting(45);
                    playTone(330, 'triangle', 0.15);
                  }}
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-[10px] rounded-xl transition-all"
                >
                  Ripristina Simmetria Neutra
                </button>
              </div>

              {/* 3D Render Area using styled SVG elements */}
              <div className="lg:col-span-8 flex flex-col items-center justify-center p-6 bg-slate-950 border border-slate-900 rounded-3xl min-h-[350px] relative overflow-hidden">
                <div className="absolute top-4 right-4 text-[9px] font-mono font-black text-slate-500 uppercase tracking-widest">
                  Rendering 3D Vettoriale Sincrono
                </div>

                {/* SVG representing a rotating multidimensional hexagon/cube sculpture */}
                <svg viewBox="0 0 300 300" className="w-56 h-56 transition-transform duration-100 ease-out">
                  <g transform={`translate(150, 150) rotate(${rotX})`}>
                    {/* Inner crystal core representing physical material */}
                    <polygon 
                      points={`0,-${extrusion / 1.5} ${extrusion / 2},-${extrusion / 3} ${extrusion / 2},${extrusion / 3} 0,${extrusion / 1.5} -${extrusion / 2},${extrusion / 3} -${extrusion / 2},-${extrusion / 3}`}
                      fill={`url(#shadowGradient-${lighting})`}
                      stroke="#A855F7"
                      strokeWidth="2.5"
                      opacity="0.8"
                      style={{ transform: `rotateY(${rotY}deg)` }}
                    />
                    {/* Coordinate axes */}
                    <line x1="-120" y1="0" x2="120" y2="0" stroke="#475569" strokeWidth="1" strokeDasharray="4,4" />
                    <line x1="0" y1="-120" x2="0" y2="120" stroke="#475569" strokeWidth="1" strokeDasharray="4,4" />
                  </g>

                  {/* Gradients */}
                  <defs>
                    <linearGradient id={`shadowGradient-${lighting}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.4" />
                      <stop offset={`${lighting}%`} stopColor="#EC4899" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0.9" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="text-center space-y-1.5 mt-4">
                  <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-widest block">
                    Monolito Falace a datazione esagonale
                  </span>
                  <p className="text-[10px] text-slate-500 font-sans max-w-sm">
                    Inquadramento Sezione B1. Modello tridimensionale geometrico caricato come espressione tangibile d'arte plastica e installazione museale contemporanea.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==================== SEZIONE C: DESIGN & AI CREATIVE STUDIO ==================== */}
        {activeTab === 'C' && (
          <div className="space-y-6 animate-fadeIn text-left">
            <div className="border-b border-slate-150 pb-4">
              <span className="px-2.5 py-0.5 bg-amber-50 text-amber-700 text-[10px] font-mono font-bold rounded">Sezione C1-C2-C3-C4</span>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mt-1">
                Studio di Design, Architettura e Arte AI
              </h2>
              <p className="text-xs text-slate-500 font-sans mt-1">
                Genera schemi di design e composizioni ecologiche assistite tramite algoritmi controllati dalla Fondazione Falace.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Creator prompt inputs */}
              <div className="lg:col-span-5 p-6 bg-slate-50 border border-slate-200 rounded-3xl space-y-5">
                <h3 className="font-mono text-xs font-black text-slate-800 uppercase tracking-wider">
                  Configura Parametri di Design
                </h3>

                <div className="space-y-2">
                  <label className="text-[11px] font-mono font-bold text-slate-600 block">Descrizione del Progetto:</label>
                  <textarea
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs text-black font-sans focus:outline-none focus:border-amber-500"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-mono font-bold text-slate-600 block">Tipologia / Layout Grafico:</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Schema Energetico', 'Layout Architettonico', 'Design di Prodotto', 'Espressione AI Art'].map((style) => (
                      <button
                        key={style}
                        type="button"
                        onClick={() => {
                          setAiStyle(style);
                          playTone(400, 'sine', 0.05);
                        }}
                        className={`py-2 px-3 border rounded-xl text-[10.5px] font-bold font-sans transition-all cursor-pointer ${aiStyle === style ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-3xs' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'}`}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isAiGenerating}
                  onClick={triggerAiGeneration}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold font-mono text-[11px] rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs disabled:opacity-50"
                >
                  {isAiGenerating ? (
                    <>
                      <RotateCw size={13} className="animate-spin" />
                      <span>Elaborazione Sincronismo AI...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={13} className="text-amber-400" />
                      <span>Genera Layout & Registra d'Ufficio</span>
                    </>
                  )}
                </button>
              </div>

              {/* Generative Visualizer Screen */}
              <div className="lg:col-span-7 bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-4 min-h-[350px] flex flex-col justify-between text-white relative overflow-hidden">
                
                {/* Simulated AI Grid Blueprint screen */}
                <div className="flex-1 flex flex-col items-center justify-center border border-dashed border-slate-800 rounded-2xl p-6 bg-slate-950/40 relative min-h-[220px]">
                  
                  {isAiGenerating ? (
                    <div className="space-y-3 text-center">
                      <div className="relative w-12 h-12 mx-auto">
                        <div className="absolute inset-0 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin" />
                        <Sparkles size={14} className="text-amber-400 absolute top-4 left-4 animate-pulse" />
                      </div>
                      <span className="text-xs font-mono font-bold text-amber-500 block tracking-wider uppercase animate-pulse">Sincronismo Generativo Attivo</span>
                      <p className="text-[10px] text-slate-500 max-w-xs leading-relaxed font-sans">
                        La Fondazione sta assemblando gli asset geometrici in aderenza alle metriche di Luca Falace...
                      </p>
                    </div>
                  ) : generatedResult ? (
                    <div className="w-full space-y-4 text-left animate-fadeIn">
                      <div className="flex items-center gap-2 text-amber-400 font-mono text-[10px] font-bold">
                        <Check size={12} />
                        <span>ATTRIBUZIONE EFFETTUATA CON SUCCESSO</span>
                      </div>
                      
                      {/* Responsive wireframe draft */}
                      <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-2 relative">
                        {/* Blueprint decorative lines */}
                        <div className="absolute top-2 right-2 w-8 h-8 border-t border-r border-amber-500/30 font-mono text-[8px] text-amber-500/30 flex items-center justify-center">AIC</div>
                        
                        <h4 className="text-sm font-bold font-display text-white">{generatedResult.title}</h4>
                        <span className="text-[9px] font-mono text-amber-500 font-bold block">{generatedResult.spec}</span>
                        <p className="text-[11px] text-slate-400 font-sans leading-relaxed pt-1.5">{generatedResult.desc}</p>
                      </div>

                      {/* AI design simulated blueprint visualization elements */}
                      <div className="grid grid-cols-3 gap-2 text-center text-[9px] font-mono text-slate-500">
                        <div className="bg-slate-900/50 p-2 rounded border border-slate-800/80">
                          <span className="block text-slate-300 font-bold">CARICO SOLARE</span>
                          <span>98.6% (Max)</span>
                        </div>
                        <div className="bg-slate-900/50 p-2 rounded border border-slate-800/80">
                          <span className="block text-slate-300 font-bold">MATERIALE</span>
                          <span>Biopolimero C1</span>
                        </div>
                        <div className="bg-slate-900/50 p-2 rounded border border-slate-800/80">
                          <span className="block text-slate-300 font-bold">REAZIONE</span>
                          <span>Endotermica</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center space-y-2.5">
                      <Cpu size={32} className="text-slate-700 mx-auto animate-pulse" />
                      <span className="text-xs font-mono font-bold text-slate-500 block uppercase">In Attesa di Input Sincrono</span>
                      <p className="text-[10px] text-slate-600 max-w-xs font-sans leading-relaxed">
                        Fornisci una descrizione testuale della tua idea di design e fai clic su Genera per caricare lo spartito d'ingegno.
                      </p>
                    </div>
                  )}
                </div>

                <div className="border-t border-slate-800 pt-3 text-[10px] font-mono text-slate-500 text-center uppercase tracking-wider leading-none">
                  Direttiva Statuto Sezione C · Controllo dell'allineamento algoritmico
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==================== SEZIONE D: TEXTS & CLASSICS READER ==================== */}
        {activeTab === 'D' && (
          <div className="space-y-6 animate-fadeIn text-left">
            <div className="border-b border-slate-150 pb-4">
              <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-mono font-bold rounded">Sezione D1-D2-D3</span>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mt-1">
                Spettacolo dell'Ingegno Letterario & Archivio Storico
              </h2>
              <p className="text-xs text-slate-500 font-sans mt-1">
                Sfoglia gli estratti letterari, saggistici e i testi di studio registrati ed editi dal Fondatore Onorario Dott. Luca Falace.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Readers settings & selector lists */}
              <div className="lg:col-span-4 space-y-5">
                <div className="p-5 bg-slate-50 border border-slate-200 rounded-3xl space-y-4">
                  <h3 className="font-mono text-xs font-black text-slate-800 uppercase tracking-wider">
                    Catalogo Saggi Falace
                  </h3>
                  
                  <div className="space-y-2">
                    {LITERARY_EXTRACTS.map((ext, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setActiveExtract(idx);
                          playTone(350 + idx * 50, 'sine', 0.08);
                        }}
                        className={`w-full text-left p-3 rounded-2xl text-xs font-bold transition-all border block cursor-pointer ${
                          activeExtract === idx 
                            ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs' 
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <span className="block text-[8px] font-mono font-bold uppercase tracking-wider mb-0.5 opacity-80">ESTRATTO #{idx+1}</span>
                        <span className="font-display font-medium leading-tight text-xs block">{ext.title}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Typography preferences */}
                <div className="p-5 bg-slate-50 border border-slate-200 rounded-3xl space-y-4 text-xs font-sans">
                  <h3 className="font-mono text-[10px] font-black text-slate-500 uppercase tracking-widest">
                    Opzioni E-Reader
                  </h3>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-650">Dimensione Carattere:</span>
                      <div className="flex items-center gap-2 font-mono font-bold">
                        <button onClick={() => setLibraryTextScale(Math.max(11, libraryTextScale - 1))} className="w-6 h-6 border border-slate-300 rounded bg-white font-bold select-none">-</button>
                        <span>{libraryTextScale}px</span>
                        <button onClick={() => setLibraryTextScale(Math.min(18, libraryTextScale + 1))} className="w-6 h-6 border border-slate-300 rounded bg-white font-bold select-none">+</button>
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-650">Colore Sfondo:</span>
                      <div className="flex gap-1.5 font-mono font-bold text-[10px]">
                        <button onClick={() => setReaderTheme('light')} className={`px-2 py-1 border rounded ${readerTheme === 'light' ? 'bg-white border-slate-900 font-bold' : 'bg-white text-slate-700 border-slate-200'}`}>Bianco</button>
                        <button onClick={() => setReaderTheme('sepia')} className={`px-2 py-1 border rounded ${readerTheme === 'sepia' ? 'bg-[#FAF6EE] border-[#8C6D31] text-[#604D1B]' : 'bg-[#FAF6EE] text-[#604D1B] border-slate-200'}`}>Pergamena</button>
                        <button onClick={() => setReaderTheme('dark')} className={`px-2 py-1 border rounded ${readerTheme === 'dark' ? 'bg-slate-900 border-slate-900 text-white' : 'bg-slate-800 text-white border-slate-200'}`}>Notte</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reader panel and readable book layout representation */}
              <div className="lg:col-span-8 space-y-4">
                <div className={`border rounded-[2.5rem] p-6 sm:p-8 min-h-[320px] transition-all flex flex-col justify-between ${
                  readerTheme === 'light' ? 'bg-white border-slate-200 text-slate-800' :
                  readerTheme === 'sepia' ? 'bg-[#FCF9F2] border-[#E8DFC9] text-[#423415] shadow-xs' :
                  'bg-slate-900 border-slate-800 text-slate-300'
                }`}>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b pb-2 select-none" style={{ borderColor: readerTheme === 'sepia' ? '#E8DFC9' : '#E2E8F0' }}>
                      <span className="text-[10px] font-mono uppercase tracking-widest font-black leading-none">
                        Fondazione Luca Falace — Biblioteca d'Ingenno
                      </span>
                      <span className="text-[9px] font-mono font-bold leading-none">
                        ISBN REGISTRAZIONE AIC
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display font-medium text-lg leading-snug tracking-tight">
                        {LITERARY_EXTRACTS[activeExtract].title}
                      </h3>
                      <span className="text-[10px] font-mono block uppercase py-0.5 tracking-wider font-bold opacity-85">
                        AUTORE: {LITERARY_EXTRACTS[activeExtract].author}
                      </span>
                    </div>

                    <p 
                      style={{ fontSize: `${libraryTextScale}px` }} 
                      className="font-sans leading-relaxed whitespace-pre-line text-justify pt-1 transition-all"
                    >
                      {LITERARY_EXTRACTS[activeExtract].text}
                    </p>
                  </div>

                  <div className="border-t pt-3 flex flex-wrap items-center justify-between text-[10px] font-mono font-semibold" style={{ borderColor: readerTheme === 'sepia' ? '#E8DFC9' : '#E2E8F0' }}>
                    <span>CONSERVATO NELL'ARCHIVIO CERN-ZENODO 2026</span>
                    <span>PAG. 1 DI 1</span>
                  </div>
                </div>

                <div className="text-center">
                  <span className="text-[10.5px] font-mono text-slate-400 font-bold block uppercase tracking-wider">
                    © Dott. Luca Falace (41+ Opere dotate di catalogo codificato ISBN)
                  </span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==================== SEZIONE E: CINEMA, THEATRE, DIRECTION & CHOREOGRAPHY ==================== */}
        {activeTab === 'E' && (
          <div className="space-y-6 animate-fadeIn text-left">
            <div className="border-b border-slate-150 pb-4">
              <span className="px-2.5 py-0.5 bg-rose-50 text-rose-700 text-[10px] font-mono font-bold rounded">Sezione E1-E2-E3</span>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mt-1">
                Cabina di Regia, Spettacolo, Danza e Sceneggiatura
              </h2>
              <p className="text-xs text-slate-500 font-sans mt-1">
                Gestisci le luci teatrali della sala virtuale, segui le sceneggiature del curatore e simula i movimenti ritmici corporei.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Console Controllers */}
              <div className="lg:col-span-4 p-5 bg-slate-50 border border-slate-200 rounded-3xl space-y-5 text-xs font-sans">
                <h3 className="font-mono text-[10px] font-black text-slate-800 uppercase tracking-widest pb-2 border-b border-slate-250/60">
                  Pannello di Regia
                </h3>

                {/* Camer Feed Select */}
                <div className="space-y-2">
                  <span className="font-bold text-slate-650 block">Canale Telecamera:</span>
                  <div className="grid grid-cols-3 gap-1.5 font-mono text-[10.5px]">
                    {['A', 'B', 'C'].map((feed) => (
                      <button
                        key={feed}
                        onClick={() => {
                          setDirectorFeed(feed as any);
                          playTone(250 + feed.charCodeAt(0) * 2, 'sine', 0.08);
                        }}
                        className={`py-1.5 border rounded-lg font-bold cursor-pointer ${directorFeed === feed ? 'bg-rose-600 text-white border-rose-600' : 'bg-white text-slate-600 hover:bg-slate-150 border-slate-200'}`}
                      >
                        CAM {feed}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Lighting parameters */}
                <div className="space-y-2">
                  <span className="font-bold text-slate-650 block">Illuminazione del Palcoscenico:</span>
                  <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                    {[
                      { id: 'warm', name: 'Alba Calda' },
                      { id: 'cosmic', name: 'Neon Cosmico' },
                      { id: 'dawn', name: 'Penombra' },
                      { id: 'spotlight', name: 'Spotlight' }
                    ].map((light) => (
                      <button
                        key={light.id}
                        onClick={() => {
                          setStageLight(light.id as any);
                          playTone(600, 'triangle', 0.05);
                        }}
                        className={`py-1.5 px-2 border rounded-lg font-bold cursor-pointer ${stageLight === light.id ? 'bg-rose-100 text-rose-800 border-rose-300' : 'bg-white text-slate-650 border-slate-200'}`}
                      >
                        {light.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dancing coreographer toggle */}
                <div className="space-y-2">
                  <span className="font-bold text-slate-650 block">Choreography Rhythmic Step:</span>
                  <button
                    onClick={() => {
                      setIsPlayingChoreography(!isPlayingChoreography);
                      playTone(523, 'sine', 0.15);
                    }}
                    className={`w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-[10.5px] rounded-xl flex items-center justify-center gap-1.5 cursor-pointer`}
                  >
                    {isPlayingChoreography ? <Pause size={12} /> : <Play size={12} />}
                    <span>{isPlayingChoreography ? 'Arresta Metronomo Corporeo' : 'Attiva Simulatore di Danza'}</span>
                  </button>
                </div>
              </div>

              {/* Theatre stage screen simulator */}
              <div className="lg:col-span-8 space-y-4">
                <div className={`p-6 rounded-[2.5rem] min-h-[300px] flex flex-col justify-between border relative overflow-hidden transition-all duration-300 ${
                  stageLight === 'warm' ? 'bg-gradient-to-br from-amber-950 via-slate-900 to-amber-900/60 border-amber-800/40 text-amber-100' :
                  stageLight === 'cosmic' ? 'bg-gradient-to-br from-[#1E1B4B] via-[#090514] to-[#2E1065] border-purple-800/40 text-purple-100' :
                  stageLight === 'dawn' ? 'bg-slate-950 border-slate-800 text-slate-350' :
                  'bg-gradient-to-b from-slate-950 via-slate-900 to-black/80 border-slate-700/50 text-white'
                }`}>
                  
                  {/* Stage Details */}
                  <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-widest font-black opacity-80 pb-3 border-b border-white/10 select-none">
                    <span>Live Stage Feed — Camera {directorFeed}</span>
                    <span className="text-xs text-rose-500 animate-pulse">● REC 4K</span>
                  </div>

                  {/* Simulated Choreoped Vector Dancer drawing inside space */}
                  <div className="flex-1 flex flex-col items-center justify-center py-6 select-none relative">
                    
                    {/* Visualizer overlay spotlights */}
                    {stageLight === 'spotlight' && (
                      <div className="absolute top-0 w-24 h-40 bg-white/15 rounded-full blur-xl filter rotate-[15deg] pointer-events-none" />
                    )}

                    {isPlayingChoreography ? (
                      <div className="space-y-4 text-center">
                        {/* Interactive animation representing body rhythms */}
                        <svg viewBox="0 0 100 100" className="w-24 h-24 mx-auto text-rose-500">
                          {/* Circle and dynamic moving dots represent choreography */}
                          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3,3" className="animate-spin-slow" />
                          
                          {/* Key poses according to step loops */}
                          {choreographyStep === 0 && (
                            <path d="M50,15 L50,60 L20,35 L80,35 M50,60 L30,90 M50,60 L70,90" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="animate-pulse" />
                          )}
                          {choreographyStep === 1 && (
                            <path d="M50,15 L50,60 L15,25 L85,45 M50,60 L35,90 M50,60 L65,85" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                          )}
                          {choreographyStep === 2 && (
                            <path d="M50,15 L50,60 L25,45 L75,25 M50,60 L25,85 M50,60 L75,90" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                          )}
                          {choreographyStep === 3 && (
                            <path d="M50,15 L50,60 L30,20 L70,20 M50,60 L40,90 M50,60 L60,90" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                          )}
                          
                          <circle cx="50" cy="18" r="6" fill="currentColor" />
                        </svg>
                        
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider block">
                          Fase Corporea: Step #{choreographyStep + 1}
                        </span>
                      </div>
                    ) : (
                      <div className="text-center space-y-2">
                        <Clapperboard size={28} className="mx-auto text-slate-600 animate-bounce" />
                        <span className="text-[10.5px] font-mono tracking-wider block uppercase font-bold text-slate-500">
                          Palcoscenico Pronto per l'azione
                        </span>
                        <p className="text-[10px] text-slate-600 max-w-sm mx-auto font-sans">
                          Seleziona il metronomo corporeo per vedere le forme antropomorfe sincronizzate d'animazione muoversi in base alle onde creative impostate.
                        </p>
                      </div>
                    )}

                  </div>

                  {/* Stage Script overlay */}
                  <div className="p-3 bg-black/40 rounded-xl border border-white/5 font-sans text-left space-y-1 select-text">
                    <span className="text-[8px] font-mono font-black text-rose-400 uppercase tracking-widest block">Sceneggiatura Spettacolo d'Ingegno</span>
                    <p className="text-[10px] italic leading-tight text-white/90">
                      "Atto I — Sulla banchina di un tempo sospeso, l'invenzione dell'accumulatore Geniusom brilla come faro marino. Due menti, una dedita alla pittura, l'altra alla termodinamica, si incontrano..."
                    </p>
                  </div>

                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==================== SEZIONE F: MUSIC SYNTHESIZER & FREQUENCIES ==================== */}
        {activeTab === 'F' && (
          <div className="space-y-6 animate-fadeIn text-left">
            <div className="border-b border-slate-150 pb-4">
              <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-mono font-bold rounded">Sezione F1-F2-F3</span>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mt-1">
                Sintetizzatore di Frequenze & Melodie Sincrone
              </h2>
              <p className="text-xs text-slate-500 font-sans mt-1">
                Suona la tastiera accademica e immetti onde armoniche reali direttamente dai tuoi altoparlanti usando l'energia del Sincronismo Creativo.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Controls */}
              <div className="lg:col-span-4 p-5 bg-slate-50 border border-slate-200 rounded-3xl space-y-5 text-xs font-sans">
                <h3 className="font-mono text-[10px] font-black text-slate-800 uppercase tracking-widest pb-2 border-b border-slate-250/60">
                  Modulazione Oscillatore
                </h3>

                {/* Waveform types */}
                <div className="space-y-2">
                  <span className="font-bold text-slate-650 block">Tipo d'Onda Sonora:</span>
                  <div className="grid grid-cols-2 gap-2 font-mono text-[10.5px]">
                    {[
                      { id: 'sine', name: 'Sinusoidale (Dolce)' },
                      { id: 'triangle', name: 'Triangolare (Pura)' },
                      { id: 'sawtooth', name: 'Dente di sega (Retro)' },
                      { id: 'square', name: 'Quadra (Chiptune)' }
                    ].map((wave) => (
                      <button
                        key={wave.id}
                        onClick={() => {
                          setWaveType(wave.id as any);
                          playTone(440, wave.id as any, 0.1);
                        }}
                        className={`py-1.5 px-2 border rounded-xl font-bold cursor-pointer transition-all ${waveType === wave.id ? 'bg-indigo-600 text-white border-indigo-600 shadow-3xs' : 'bg-white text-slate-650 hover:bg-slate-100 border-slate-200'}`}
                      >
                        {wave.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Vibrato parameters */}
                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-[10px] font-bold text-slate-500">
                    <span>Vibrato / Frequenza Regolazione:</span>
                    <span>{vibratoSpeed} Hz</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="15" 
                    value={vibratoSpeed} 
                    onChange={(e) => setVibratoSpeed(parseInt(e.target.value))} 
                    className="w-full h-1 bg-slate-250 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div className="p-4 bg-indigo-50 border border-indigo-250/50 rounded-2xl block">
                  <div className="flex items-center gap-1.5 text-indigo-900 font-mono text-[10px] font-black uppercase tracking-wider mb-1">
                    <Volume2 size={13} />
                    <span>Insegnamento Didattico F1</span>
                  </div>
                  <p className="text-[10px] text-indigo-700 leading-normal font-sans">
                    La musica è la sezione d'ingegno molecolare che stimola i recettori dell'emisfero logico destro. Suona liberamente i toni per testare la latenza d'accordo dell'Ente.
                  </p>
                </div>
              </div>

              {/* Piano Keyboard visualizer */}
              <div className="lg:col-span-8 bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-6 text-white text-center">
                
                <div className="space-y-1 select-none">
                  <span className="text-[10px] font-mono font-black text-indigo-400 uppercase tracking-widest block">Tastiera Accademica Sincronismo Creativo©</span>
                  <p className="text-[10px] text-slate-500 font-sans">Clicca sulla nota per emettere la frequenza d'accordo corrispondente certificata dal MiC.</p>
                </div>

                {/* Active Key details */}
                <div className="min-h-[46px] border border-slate-800 rounded-xl bg-slate-950/60 flex items-center justify-center font-mono">
                  {currentSynthNote ? (
                    <div className="space-y-0.5 animate-fadeIn">
                      <span className="text-xs text-indigo-400 font-black">RIPRODUZIONE NOTA: {currentSynthNote}</span>
                      <p className="text-[9px] text-slate-500 leading-none">Frequenza: {pianoNotes.find(n => n.label === currentSynthNote)?.freq} Hz</p>
                    </div>
                  ) : (
                    <span className="text-[10px] text-slate-600 block uppercase tracking-wide">Premi un tasto per suonare</span>
                  )}
                </div>

                {/* Keyboard Grid layout */}
                <div className="flex justify-center gap-1.5 sm:gap-2.5 max-w-lg mx-auto py-4">
                  {pianoNotes.map((note) => {
                    const isPlaying = currentSynthNote === note.label;
                    return (
                      <button
                        key={note.label}
                        onClick={() => playSynthesizer(note.label, note.freq)}
                        style={{ height: '140px' }}
                        className={`w-12 sm:w-14 rounded-b-xl border relative font-mono text-[9px] font-bold flex flex-col justify-end pb-3 transition-all cursor-pointer ${
                          isPlaying 
                            ? 'bg-indigo-400 text-indigo-950 border-indigo-400 shadow-md scale-95' 
                            : 'bg-white text-slate-800 hover:bg-slate-100 border-slate-350 shadow-xs active:scale-95'
                        }`}
                      >
                        {/* Keyboard visual black-key indicators */}
                        {['DO', 'RE', 'FA', 'SOL', 'LA'].includes(note.label) && (
                          <div className="absolute top-0 right-[-6px] sm:right-[-8px] w-3.5 sm:w-4.5 h-16 bg-slate-900 rounded-b border border-slate-950 z-20 pointer-events-none" />
                        )}
                        <span className="text-[11px] block text-center font-bold">{note.label}</span>
                        <span className="text-[8px] block text-center opacity-65 leading-none">{note.freq}</span>
                      </button>
                    );
                  })}
                </div>

              </div>

            </div>
          </div>
        )}

        {/* ==================== SEZIONE G: INVENTIONS & SCIENTIFIC BLUEPRINTS ==================== */}
        {activeTab === 'G' && (
          <div className="space-y-6 animate-fadeIn text-left">
            <div className="border-b border-slate-150 pb-4">
              <span className="px-2.5 py-0.5 bg-yellow-50 text-yellow-700 text-[10px] font-mono font-bold rounded">Sezione G1-G2-G3-G4</span>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mt-1">
                Laboratorio d'Invenzione, Brevetti ed Energie Alternative
              </h2>
              <p className="text-xs text-slate-500 font-sans mt-1">
                Interagisci con i registri dei brevetti d'Ingegno di Luca Falace: il sistema "Geniusom" e la tuta "Eco-Thermodynamic Suit".
              </p>
            </div>

            {/* Sub-Switch button tabs for Inventions */}
            <div className="flex gap-2 border-b border-slate-100 pb-3" id="invention-switcher">
              <button
                onClick={() => {
                  setActiveInvention('suit');
                  playTone(550, 'sine', 0.1);
                }}
                className={`py-1.5 px-4 font-mono font-bold text-[10.5px] rounded-xl border transition-all cursor-pointer ${
                  activeInvention === 'suit' 
                    ? 'bg-slate-900 text-white border-slate-900 shadow-3xs' 
                    : 'bg-white text-slate-650 border-slate-205 hover:bg-slate-50'
                }`}
              >
                1. Eco-Thermodynamic Suit
              </button>
              <button
                onClick={() => {
                  setActiveInvention('geniusom');
                  playTone(600, 'sine', 0.1);
                }}
                className={`py-1.5 px-4 font-mono font-bold text-[10.5px] rounded-xl border transition-all cursor-pointer ${
                  activeInvention === 'geniusom' 
                    ? 'bg-slate-900 text-white border-slate-900 shadow-3xs' 
                    : 'bg-white text-slate-650 border-slate-205 hover:bg-slate-50'
                }`}
              >
                2. Geniusom Solar Accumulator
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* ECO SUIT RENDER */}
              {activeInvention === 'suit' ? (
                <>
                  <div className="lg:col-span-4 p-5 bg-slate-50 border border-slate-200 rounded-3xl space-y-4 text-xs font-sans">
                    <h3 className="font-mono text-[11px] font-black text-slate-800 uppercase tracking-wider">
                      Sensori Biometrici Tuta
                    </h3>

                    <div className="space-y-3 font-semibold text-slate-700">
                      <div className="flex justify-between items-center p-2.5 bg-white border border-slate-200 rounded-xl">
                        <span>Temperatura Corpo:</span>
                        <span className={`font-mono font-bold ${ecoSuitTemp > 37 ? 'text-rose-600' : 'text-slate-900'}`}>
                          {ecoSuitTemp.toFixed(2)} °C
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-2.5 bg-white border border-slate-200 rounded-xl">
                        <span>Frequenza Cardiaca:</span>
                        <span className="font-mono font-bold text-slate-905">
                          {ecoSuitPulse} BPM
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-2.5 bg-white border border-slate-200 rounded-xl">
                        <span>Metabolismo O2:</span>
                        <span className="font-mono font-bold text-emerald-600">
                          98.4 % (Ottimale)
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setIsRegulating(!isRegulating);
                        playTone(528, 'sine', 0.3); // healing resonance signal
                      }}
                      className={`w-full py-2.5 text-white font-mono font-bold text-[10.5px] rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer ${isRegulating ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-900 hover:bg-slate-800'}`}
                    >
                      <Zap size={12} className="text-yellow-400" />
                      <span>{isRegulating ? 'Regolazione Termica Attiva ✓' : 'Attiva Regolazione Termofisica'}</span>
                    </button>
                  </div>

                  <div className="lg:col-span-8 bg-slate-950 p-6 rounded-[2.5rem] border border-slate-900 text-white min-h-[300px] flex flex-col justify-between">
                    <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-slate-400">
                      <span>Progetto: Eco-Thermodynamic Suit</span>
                      <span>Stato: {isRegulating ? 'Sotto Controllo Termofisico' : 'Monitoraggio Passivo'}</span>
                    </div>

                    {/* Suit schematic wireframe drawing */}
                    <div className="flex-1 flex justify-center py-4 select-none">
                      <svg viewBox="0 0 100 120" className="w-28 text-yellow-500 animate-pulse">
                        {/* Human head */}
                        <circle cx="50" cy="15" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
                        {/* Suit contours */}
                        <path d="M50,24 L50,60 M50,30 L20,40 M50,30 L80,40 M30,40 L30,68 M70,40 L70,68 M50,60 L38,100 M50,60 L62,100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                        {/* Thermal nodes */}
                        <circle cx="50" cy="38" r="3" fill="#EF4444" />
                        <circle cx="30" cy="55" r="2.5" fill="#10B981" />
                        <circle cx="70" cy="55" r="2.5" fill="#10B981" />
                        <circle cx="42" cy="85" r="2.5" fill="#3B82F6" />
                        <circle cx="58" cy="85" r="2.5" fill="#3B82F6" />
                      </svg>
                    </div>

                    <p className="text-[10px] text-slate-400 font-sans leading-relaxed text-center">
                      La tuta eco-termodinamica (inventata da Luca Falace) impiega fibre conduttive ed elementi di ricarica solare per garantire biosintonia adattiva senza accumulo di calore tossico.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="lg:col-span-4 p-5 bg-slate-50 border border-slate-200 rounded-3xl space-y-4 text-xs font-sans">
                    <h3 className="font-mono text-[11px] font-black text-slate-800 uppercase tracking-wider">
                      Stato Accumulo Energia
                    </h3>

                    <div className="space-y-3 font-semibold text-slate-700">
                      <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
                        <div className="flex justify-between items-center text-[10px] font-mono">
                          <span>Accumulo Cella Solare:</span>
                          <span className="font-bold text-emerald-600">{geniusomCharge}%</span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                          <div className="bg-emerald-500 h-1.5 transition-all" style={{ width: `${geniusomCharge}%` }} />
                        </div>
                      </div>

                      <div className="flex justify-between items-center p-2.5 bg-white border border-slate-200 rounded-xl">
                        <span>Pressione Solenoidale:</span>
                        <span className="font-mono font-bold text-slate-905">
                          1.24 Bar (Ottimale)
                        </span>
                      </div>

                      <div className="flex justify-between items-center p-2.5 bg-white border border-slate-200 rounded-xl">
                        <span>Indice Magnetolitico:</span>
                        <span className="font-mono font-bold text-yellow-600">
                          432 MHz
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setGeniusomCharge(100);
                        playTone(720, 'sine', 0.25);
                      }}
                      className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-[10.5px] rounded-xl cursor-pointer shadow-3xs"
                    >
                      Forza Carica Elettro-Magnetica
                    </button>
                  </div>

                  <div className="lg:col-span-8 bg-slate-950 p-6 rounded-[2.5rem] border border-slate-900 text-white min-h-[300px] flex flex-col justify-between">
                    <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-slate-400">
                      <span>Progetto: Geniusom</span>
                      <span>Unità: Accumulatore Magneto-Solare Marino</span>
                    </div>

                    {/* Geniusom schematic blueprint drawing */}
                    <div className="flex-1 flex justify-center py-4 select-none">
                      <svg viewBox="0 0 100 100" className="w-24 text-amber-500">
                        {/* Sun rays rays accumulator */}
                        <circle cx="50" cy="50" r="28" fill="none" stroke="currentColor" strokeWidth="2.5" />
                        <line x1="50" y1="10" x2="50" y2="22" stroke="currentColor" strokeWidth="2" />
                        <line x1="50" y1="90" x2="50" y2="78" stroke="currentColor" strokeWidth="2" />
                        <line x1="10" y1="50" x2="22" y2="50" stroke="currentColor" strokeWidth="2" />
                        <line x1="90" y1="50" x2="78" y2="50" stroke="currentColor" strokeWidth="2" />
                        {/* Internal magnetic spirals */}
                        <path d="M40,50 A10,10 0 1,0 60,50 A10,10 0 1,0 40,50" fill="none" stroke="#EF4444" strokeWidth="2" />
                      </svg>
                    </div>

                    <p className="text-[10px] text-slate-400 font-sans leading-relaxed text-center">
                      Il sistema Geniusom (brevetto d'invenzione registrato) integra la cattura delle maree salmastre con accumulatori a magnetismo permanente, immagazzinando fino a 10 volte più potenziale d'attrito.
                    </p>
                  </div>
                </>
              )}

            </div>
          </div>
        )}

        {/* ==================== SEZIONE H: WELLNESS, SOUND & COLOUR THERAPY ==================== */}
        {activeTab === 'H' && (
          <div className="space-y-6 animate-fadeIn text-left">
            <div className="border-b border-slate-150 pb-4">
              <span className="px-2.5 py-0.5 bg-pink-50 text-pink-700 text-[10px] font-mono font-bold rounded">Sezione H1-H2-H3-H4</span>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 mt-1">
                Oasi del Benessere, Cromoterapia e Yoga
              </h2>
              <p className="text-xs text-slate-500 font-sans mt-1">
                Fai pratica con il simulatore di respirazione diaframmatica. Attiva le frequenze di cromoterapia e musicoterapia bioenergetica della fondazione.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Breathing & Yoga deck */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Diaphragmatic Breath */}
                <div className="p-5 bg-slate-50 border border-slate-200 rounded-3xl text-center space-y-4">
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-mono font-black text-pink-600 uppercase tracking-widest block">Metodo Respirazione Sincrona</span>
                    <h3 className="font-bold text-slate-900 text-sm">Respiro Diaframmatico Assistito</h3>
                  </div>

                  {/* Expanding Breathing Orb */}
                  <div className="relative w-36 h-36 mx-auto flex items-center justify-center select-none">
                    
                    {/* Pulsing ring scaling with states */}
                    <div 
                      className={`absolute rounded-full border border-pink-400/40 bg-pink-500/10 transition-all duration-1000 ${
                        breathingPhase === 'inspira' ? 'w-32 h-32 opacity-100' :
                        breathingPhase === 'trattieni' ? 'w-32 h-32 opacity-100 scale-105' :
                        'w-16 h-16 opacity-40'
                      }`} 
                    />
                    
                    <div className="relative z-10 space-y-1">
                      <span className="text-xs font-mono font-black text-pink-700 uppercase tracking-widest block transition-all">
                        {breathingPhase}
                      </span>
                      <span className="text-2xl font-mono font-black text-slate-905 block">
                        {breathingCounter}s
                      </span>
                    </div>

                  </div>

                  <p className="text-[10px] text-slate-500 leading-relaxed font-sans px-3">
                    Inala con l'espansione e rilascia con il restringimento del cerchio biologico. Ripristina l'equilibrio cardiovascolare.
                  </p>
                </div>

                {/* Yoga custom posture card */}
                <div className="p-5 bg-slate-50 border border-slate-200 rounded-3xl space-y-3 font-sans">
                  <h3 className="font-mono text-[10.5px] font-black text-purple-800 uppercase tracking-wider border-b border-purple-100 pb-2">
                    Studio Posture Yoga H3
                  </h3>
                  
                  <div className="space-y-2">
                    {YOGA_POSTURES.map((pos) => (
                      <div key={pos.name} className="p-3 bg-white border border-slate-150 rounded-xl space-y-1">
                        <div className="flex justify-between items-center text-[11px] font-bold text-slate-900">
                          <span>{pos.name}</span>
                          <span className="text-[8.5px] font-mono text-purple-600 bg-purple-50 px-1 py-0.5 rounded border border-purple-100">{pos.benefit}</span>
                        </div>
                        <p className="text-[10px] text-slate-550 leading-tight">{pos.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Cromoterapia Auric panel */}
              <div className="lg:col-span-7 space-y-4">
                <div 
                  style={{ backgroundColor: selectedTherapyColor }} 
                  className="p-6 md:p-8 rounded-[2.5rem] border border-slate-200/50 min-h-[300px] flex flex-col justify-between transition-all duration-700"
                >
                  <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-widest font-black text-slate-700 select-none">
                    <span>Oasi di Cromoterapia Sincrona</span>
                    <span>FREQUENZA CELLULARE</span>
                  </div>

                  {/* Frequency therapeutic center */}
                  <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3 select-none">
                    <span className="w-10 h-10 rounded-full bg-white/40 flex items-center justify-center text-slate-800 border border-white/60 shadow-3xs">
                      {isSoundTherapyPlaying ? <Volume2 size={16} className="animate-bounce" /> : <Pause size={16} />}
                    </span>
                    
                    <div className="space-y-1">
                      <h4 className="text-base font-bold font-display text-slate-900 uppercase">
                        {therapyFreqRef.current}Hz RESONATOR
                      </h4>
                      <p className="text-[10.5px] text-slate-650 font-sans max-w-sm leading-relaxed mx-auto">
                        Il colore agisce in sincronia con l'onda acustica. Questa frequenza vibrazionale stimola la bio-risonanza rigenerativa dell'organismo.
                      </p>
                    </div>

                    <button
                      onClick={() => toggleSoundTherapy(therapyFreqRef.current)}
                      className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-[10px] rounded-xl cursor-pointer transition-all shadow-3xs"
                    >
                      {isSoundTherapyPlaying ? 'Spegni Frequenza Bioenergetica' : 'Emetti Onda Sonora Biologica'}
                    </button>
                  </div>

                  {/* Aura selection controllers */}
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-600/10">
                    {[
                      { color: '#E0F2FE', freq: 432, name: '432Hz Accordo Cosmico' },
                      { color: '#D1FAE5', freq: 528, name: '528Hz Riparazione' },
                      { color: '#FDF2F8', freq: 639, name: '639Hz Connessione' }
                    ].map((channel) => (
                      <button
                        key={channel.freq}
                        onClick={() => changeTherapyAura(channel)}
                        className="py-1.5 px-0.5 bg-white/60 hover:bg-white/90 border border-white/80 rounded-xl font-mono text-[9.5px] font-bold text-slate-800 cursor-pointer block text-center"
                      >
                        <span className="block font-black text-slate-950">{channel.freq}Hz</span>
                        <span className="text-[7.5px] opacity-75">{channel.name.split(' ')[1]}</span>
                      </button>
                    ))}
                  </div>

                </div>

                <div className="text-center font-mono text-[10px] text-slate-400 font-bold uppercase tracking-wider block leading-none">
                  Inquadramento Sezione H3-H4 · Scuola Olistica Fondazione Falace
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

    </div>
  );
}
