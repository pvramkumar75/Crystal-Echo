
import React, { useState, useEffect, useRef } from 'react';
import { AppState, Crystal, HealingMethod, Prescription, IdentificationResult } from './types';
import { CRYSTALS, METHODS } from './constants';
import { getLithotherapyAdvice, identifyCrystal } from './geminiService';

// --- Shared Components ---

const SectionTitle: React.FC<{ title: string; subtitle?: string; light?: boolean; center?: boolean; serifItalic?: boolean }> = ({ title, subtitle, light, center, serifItalic }) => (
  <div className={`mb-12 ${center ? 'text-center mx-auto' : 'text-left'}`}>
    <h2 className={`text-5xl md:text-7xl font-black mb-6 ${light ? 'text-white' : 'text-stone-900'} leading-tight tracking-tighter serif ${serifItalic ? 'italic' : ''}`}>
      {title}
    </h2>
    {subtitle && <p className={`${light ? 'text-stone-300' : 'text-stone-500'} text-lg max-w-2xl ${center ? 'mx-auto' : ''} font-medium leading-relaxed`}>
      {subtitle}
    </p>}
  </div>
);

// --- Lithotherapy Definition Section ---

const DefinitionSection: React.FC = () => (
  <section className="max-w-7xl mx-auto px-6 py-32 border-y border-stone-100">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
      <div className="lg:col-span-4">
        <span className="text-indigo-600 text-xs font-black uppercase tracking-[0.4em] mb-4 block">The Science of Stone</span>
        <h3 className="text-4xl md:text-5xl font-black text-stone-900 serif italic leading-tight mb-8">What is <br/>Lithotherapy?</h3>
        <div className="w-16 h-0.5 bg-indigo-600"></div>
      </div>
      <div className="lg:col-span-8">
        <p className="text-2xl md:text-3xl text-stone-700 serif leading-relaxed mb-8">
          Derived from the Greek <span className="italic font-bold text-stone-900">lithos</span> (stone) and <span className="italic font-bold text-stone-900">therapeia</span> (care), Lithotherapy is the ancient practice of utilizing the <span className="text-indigo-600 font-bold">unique vibrational frequencies</span> of minerals and crystals to harmonize the human bio-field.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-stone-500">
          <p className="text-lg leading-relaxed italic">
            Every crystal possesses a specific, stable geometric lattice that emits a constant frequency. Through resonance, these frequencies can interact with our own energy centers, promoting balance, clarity, and physical well-being.
          </p>
          <p className="text-lg leading-relaxed italic">
            It is not merely myth, but a dialogue between the Earth's oldest records and our modern spirits—a bridge between geology and the soul's journey toward equilibrium.
          </p>
        </div>
      </div>
    </div>
  </section>
);

// --- Chakra Explorer ---

const CHAKRAS = [
  { name: 'Root', color: '#ef4444', focus: 'Stability & Security' },
  { name: 'Sacral', color: '#f97316', focus: 'Creativity & Emotion' },
  { name: 'Solar Plexus', color: '#eab308', focus: 'Willpower & Confidence' },
  { name: 'Heart', color: '#22c55e', focus: 'Love & Compassion' },
  { name: 'Throat', color: '#3b82f6', focus: 'Communication & Truth' },
  { name: 'Third Eye', color: '#6366f1', focus: 'Intuition & Foresight' },
  { name: 'Crown', color: '#a855f7', focus: 'Spirituality & Connection' }
];

const ChakraSection: React.FC = () => (
  <section className="py-24 bg-white rounded-[4rem] my-12 shadow-sm border border-stone-50 overflow-hidden relative">
    <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50/50 blur-[120px] rounded-full -mr-48 -mt-48"></div>
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <SectionTitle 
        title="The Seven Energy Centers" 
        subtitle="The vibrational architecture of the human spirit, where matter meets the intangible." 
      />
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {CHAKRAS.map((c) => (
          <div key={c.name} className="group cursor-default">
            <div className="aspect-[3/4] rounded-3xl bg-stone-50 border border-stone-100 p-6 flex flex-col items-center text-center transition-all duration-500 hover:shadow-xl hover:-translate-y-2 group-hover:bg-white">
              <div 
                className="w-12 h-12 rounded-full mb-6 shadow-lg shadow-current opacity-20 group-hover:opacity-100 transition-opacity" 
                style={{ backgroundColor: c.color }}
              ></div>
              <h4 className="font-black text-stone-900 text-lg mb-2">{c.name}</h4>
              <p className="text-[10px] uppercase font-bold text-stone-400 tracking-widest leading-tight">{c.focus}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// --- Moon Module ---

const MoonDashboard: React.FC = () => {
  const [phase, setPhase] = useState('Waxing Gibbous');
  const [illumination, setIllumination] = useState(82);

  useEffect(() => {
    const phases = ['New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous', 'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'];
    const date = new Date();
    const day = date.getDate() % phases.length;
    setPhase(phases[day]);
    setIllumination(Math.floor(Math.random() * 100));
  }, []);

  const getAdvice = () => {
    if (phase.includes('Full')) return 'Peak charging night. Place all stones under direct moonlight.';
    if (phase.includes('New')) return 'Purification cycle. Ideal for deep cleansing and setting new intents.';
    if (phase.includes('Waxing')) return 'Manifestation cycle. Best for stones of abundance and growth.';
    return 'Release cycle. Use for protective stones and letting go of negative energy.';
  };

  return (
    <div className="bg-stone-900 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl mb-12 group">
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/20 blur-[100px] -mr-40 -mt-40 rounded-full group-hover:opacity-100 opacity-50 transition-opacity"></div>
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
        <div className="w-48 h-48 md:w-56 md:h-56 relative shrink-0">
          <div className="absolute inset-0 bg-white/5 rounded-full animate-pulse"></div>
          <div className="absolute inset-4 bg-gradient-to-br from-white to-stone-500 rounded-full shadow-[0_0_80px_rgba(255,255,255,0.2)]"></div>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-full h-full rounded-full bg-stone-900/60 backdrop-blur-[1px]" style={{ clipPath: `inset(0 ${100-illumination}% 0 0)` }}></div>
          </div>
        </div>
        <div className="flex-1 text-center md:text-left">
          <span className="text-indigo-400 text-xs font-bold uppercase tracking-[0.3em] mb-4 block">Celestial Alignment</span>
          <h3 className="text-5xl md:text-6xl font-bold mb-4 serif italic">{phase}</h3>
          <div className="flex items-center justify-center md:justify-start gap-4 mb-8">
            <span className="bg-white/10 px-4 py-2 rounded-full text-xs font-bold border border-white/10 tracking-widest">{illumination}% Illuminated</span>
            <span className="text-sm text-stone-400">Current Phase: Alchemical Growth</span>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl max-w-xl">
             <p className="text-stone-300 text-lg italic leading-relaxed">
               {getAdvice()}
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Crystal ID Scanner ---

const CrystalScanner: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IdentificationResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setResult(null);

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = (reader.result as string).split(',')[1];
      try {
        const data = await identifyCrystal(base64);
        setResult(data);
      } catch (err) {
        alert("The energy was too clouded to identify. Try a clearer photo.");
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-6xl mx-auto py-24 px-6">
      <SectionTitle 
        title="Alchemist's Lens" 
        subtitle="Harness computer vision to decode the atomic vibration of mysterious minerals in your care." 
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-8">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="aspect-square bg-white border-2 border-dashed border-stone-200 rounded-[4rem] flex flex-col items-center justify-center cursor-pointer hover:border-indigo-400 transition-all group overflow-hidden relative shadow-sm hover:shadow-2xl"
          >
            {loading ? (
              <div className="text-center">
                <div className="animate-spin h-16 w-16 border-4 border-indigo-500 border-t-transparent rounded-full mx-auto mb-6"></div>
                <p className="text-stone-500 font-black tracking-widest uppercase text-[10px]">Analyzing Crystal Resonance...</p>
              </div>
            ) : (
              <>
                <div className="w-20 h-20 bg-indigo-50 rounded-3xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <svg className="w-10 h-10 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <p className="text-stone-900 font-black text-xl mb-1">Begin the Scan</p>
                <p className="text-stone-400 text-sm font-medium">Capture the mineral's geometric record</p>
              </>
            )}
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
          </div>
          <div className="grid grid-cols-3 gap-4">
             <div className="bg-stone-50 p-4 rounded-2xl text-center border border-stone-100">
               <span className="block text-indigo-500 text-xl mb-1">✨</span>
               <span className="text-[9px] font-black uppercase text-stone-400 tracking-tighter">Clear Clarity</span>
             </div>
             <div className="bg-stone-50 p-4 rounded-2xl text-center border border-stone-100">
               <span className="block text-indigo-500 text-xl mb-1">📸</span>
               <span className="text-[9px] font-black uppercase text-stone-400 tracking-tighter">Direct Focus</span>
             </div>
             <div className="bg-stone-50 p-4 rounded-2xl text-center border border-stone-100">
               <span className="block text-indigo-500 text-xl mb-1">🌞</span>
               <span className="text-[9px] font-black uppercase text-stone-400 tracking-tighter">Natural Light</span>
             </div>
          </div>
        </div>

        <div className="flex flex-col">
          {result ? (
            <div className="bg-white rounded-[4rem] p-12 shadow-2xl shadow-indigo-100/50 border border-indigo-50 flex-grow animate-in slide-in-from-right-8 duration-700">
              <div className="flex justify-between items-start mb-10">
                <div>
                  <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em] block mb-2">Resonant Match</span>
                  <h3 className="text-5xl font-black text-stone-900 serif italic mb-2">{result.name}</h3>
                  <div className="flex gap-4">
                    <span className="text-stone-400 text-sm font-bold serif italic">Hindi: {result.hindiName}</span>
                    <span className="text-stone-400 text-sm font-bold serif italic">Telugu: {result.teluguName}</span>
                  </div>
                </div>
                <div className="bg-indigo-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                  {result.confidence} Match
                </div>
              </div>
              
              <div className="space-y-10">
                <section>
                  <h4 className="text-xs font-black text-stone-300 uppercase tracking-widest mb-4">Core Frequency</h4>
                  <p className="text-stone-700 leading-relaxed font-bold text-2xl serif italic">{result.primaryProperty}</p>
                </section>

                <div className="grid grid-cols-2 gap-8">
                  <div className="bg-stone-50/50 p-6 rounded-3xl border border-stone-100">
                    <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest block mb-2">Chakra</span>
                    <span className="text-stone-900 font-black text-lg">{result.chakra}</span>
                  </div>
                  <div className="bg-stone-50/50 p-6 rounded-3xl border border-stone-100">
                    <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest block mb-2">Nature</span>
                    <span className="text-stone-900 font-black text-lg italic serif">Earth Memory</span>
                  </div>
                </div>

                <section>
                  <h4 className="text-xs font-black text-stone-300 uppercase tracking-widest mb-4">Historical Record</h4>
                  <p className="text-stone-500 text-lg leading-relaxed italic serif">
                    {result.history}
                  </p>
                </section>
              </div>
            </div>
          ) : (
            <div className="flex-grow flex items-center justify-center text-center p-16 border-2 border-stone-100 rounded-[4rem] bg-stone-50/30">
              <div className="max-w-xs">
                <div className="w-20 h-20 bg-white rounded-full mx-auto mb-8 flex items-center justify-center text-stone-200 shadow-inner">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a2 2 0 00-1.96 1.414l-.477 2.387a2 2 0 001.414 1.96l2.387.477a2 2 0 001.96-1.414l.477-2.387a2 2 0 00-1.414-1.96l-2.387-.477z" /></svg>
                </div>
                <h4 className="text-stone-400 font-black text-xl mb-2 serif italic">Waiting for Transmission</h4>
                <p className="text-stone-300 text-sm font-medium">Identify a specimen to unlock its energetic profile and ancient lineage.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Consultation ---

const ConsultationWrapper: React.FC = () => {
  const [issue, setIssue] = useState('');
  const [loading, setLoading] = useState(false);
  const [prescription, setPrescription] = useState<Prescription | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!issue) return;
    setLoading(true);
    try {
      const res = await getLithotherapyAdvice(issue);
      setPrescription(res);
    } catch (err) {
      alert("The Oracle is currently silent. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12">
      <form onSubmit={handleSubmit} className="space-y-8">
        <textarea 
          className="w-full h-48 bg-stone-50 border-none rounded-[3rem] p-10 text-2xl text-stone-800 outline-none focus:ring-4 focus:ring-indigo-100/50 transition-all placeholder:text-stone-300 font-medium serif italic"
          placeholder="I seek clarity in my heart space and protection from external chaos..."
          value={issue}
          onChange={(e) => setIssue(e.target.value)}
        />
        <button 
          disabled={loading || !issue}
          className="w-full bg-stone-900 text-white py-8 rounded-3xl font-black text-2xl hover:bg-black disabled:bg-stone-50 disabled:text-stone-200 transition-all shadow-2xl shadow-stone-100 flex items-center justify-center gap-4 group"
        >
          {loading ? (
             <>
               <div className="animate-spin h-6 w-6 border-2 border-white border-t-transparent rounded-full"></div>
               Aligning Frequencies...
             </>
          ) : (
            <>
               <span className="group-hover:rotate-12 transition-transform">✨</span>
               Consult the Oracle
            </>
          )}
        </button>
      </form>

      {prescription && (
        <div className="pt-20 animate-in fade-in slide-in-from-bottom-12 duration-1000">
           <div className="border-t border-stone-100 pt-20">
             <div className="flex flex-col md:flex-row justify-between mb-12 gap-8 items-start">
                <div className="max-w-xl">
                  <span className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.4em] block mb-4">Divine Alignment</span>
                  <h3 className="text-7xl font-black text-stone-900 serif italic leading-none mb-4">{prescription.stoneName}</h3>
                  <div className="flex flex-col gap-1 mb-8">
                    <span className="text-stone-400 text-lg font-bold serif italic">Hindi: {prescription.hindiName}</span>
                    <span className="text-stone-400 text-lg font-bold serif italic">Telugu: {prescription.teluguName}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="bg-stone-900 text-white px-8 py-5 rounded-[2rem] flex flex-col justify-center text-center shadow-xl">
                     <span className="text-[9px] font-black uppercase text-stone-400 tracking-widest mb-1">Color Vibration</span>
                     <span className="font-black text-lg tracking-tight serif italic">{prescription.color}</span>
                  </div>
                  <div className="bg-indigo-600 text-white px-8 py-5 rounded-[2rem] flex flex-col justify-center text-center shadow-xl">
                     <span className="text-[9px] font-black uppercase text-white/50 tracking-widest mb-1">Required Weight</span>
                     <span className="font-black text-lg tracking-tight serif italic">{prescription.weight}</span>
                  </div>
                </div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                <div className="space-y-12">
                  <section>
                    <h4 className="text-[10px] font-black text-stone-300 uppercase tracking-[0.3em] mb-6 italic">Spiritual Necessity</h4>
                    <p className="text-stone-700 leading-relaxed font-bold text-2xl serif italic">{prescription.healingProperties}</p>
                  </section>
                  <section>
                    <h4 className="text-[10px] font-black text-stone-300 uppercase tracking-[0.3em] mb-6 italic">Physical Placement</h4>
                    <p className="text-stone-600 leading-relaxed font-medium text-lg serif italic">{prescription.wearingInstructions}</p>
                  </section>
                </div>
                <div className="space-y-12">
                   <section className="bg-stone-50/50 p-12 rounded-[4rem] border border-stone-100 shadow-inner">
                      <h4 className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em] mb-6">Oracle Message</h4>
                      <p className="text-stone-900 font-bold text-2xl leading-relaxed serif italic">"{prescription.advice}"</p>
                   </section>
                   <section>
                      <h4 className="text-[10px] font-black text-stone-300 uppercase tracking-[0.3em] mb-6 italic">Maintenance Ritual</h4>
                      <p className="text-stone-500 text-lg leading-relaxed serif italic">{prescription.cleansingMethod}</p>
                   </section>
                </div>
             </div>
           </div>
        </div>
      )}
    </div>
  );
};

// --- Navigation ---

const Navbar: React.FC<{ active: AppState; onChange: (s: AppState) => void }> = ({ active, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const items: { id: AppState; label: string; icon: string }[] = [
    { id: 'home', label: 'The Oracle', icon: '✨' },
    { id: 'scanner', label: 'Alchemist Lens', icon: '📸' },
    { id: 'methods', label: 'Ritual Records', icon: '🕯️' },
  ];

  return (
    <nav className="bg-white/70 backdrop-blur-2xl sticky top-0 z-[100] border-b border-stone-100/50">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => onChange('home')}>
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-xl shadow-indigo-100 group-hover:rotate-12 transition-transform duration-500">✦</div>
          <h1 className="text-3xl font-black tracking-tighter text-stone-900 serif">CrystalEcho</h1>
        </div>

        <div className="hidden lg:flex gap-2">
          {items.map(item => (
            <button
              key={item.id}
              onClick={() => onChange(item.id)}
              className={`px-6 py-2.5 rounded-2xl text-[11px] uppercase tracking-[0.2em] font-black transition-all ${active === item.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-stone-400 hover:text-stone-900 hover:bg-stone-50'}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-3 text-stone-900 bg-stone-50 rounded-xl">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M12 12h8m-12 6h12" /></svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-stone-100 p-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
          {items.map(item => (
            <button
              key={item.id}
              onClick={() => { onChange(item.id); setIsOpen(false); }}
              className={`w-full text-left px-8 py-5 rounded-3xl text-lg font-black flex items-center gap-4 ${active === item.id ? 'bg-indigo-600 text-white' : 'bg-stone-50 text-stone-600'}`}
            >
              <span className="text-2xl">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

// --- App Container ---

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<AppState>('home');

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfaf8]">
      <Navbar active={currentPage} onChange={setCurrentPage} />
      
      <main className="flex-grow">
        {currentPage === 'home' && (
          <div className="animate-in fade-in duration-1000">
            {/* HERO SECTION */}
            <section className="max-w-7xl mx-auto pt-24 pb-16 px-6 text-center">
              <div className="inline-flex items-center gap-2 bg-white border border-stone-100 px-4 py-1 rounded-full mb-8 shadow-sm">
                 <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
                 <span className="text-[10px] font-black text-stone-500 uppercase tracking-widest">Earth Memory Live</span>
              </div>
              <h2 className="text-7xl md:text-[9rem] font-black text-stone-900 mb-10 leading-[0.85] tracking-tighter serif">
                Seek the Silent <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-500 italic">Vibration.</span>
              </h2>
              <p className="text-2xl text-stone-500 mb-12 max-w-3xl mx-auto leading-relaxed serif italic">
                A digital conduit for mineral wisdom. Decode the energetic lattice of the Earth to harmonize your modern experience.
              </p>
            </section>

            {/* DEFINITION SECTION */}
            <DefinitionSection />

            {/* THE ORACLE (MAIN FEATURE) */}
            <section className="max-w-6xl mx-auto py-32 px-6">
              <SectionTitle 
                title="The Sacred Oracle" 
                subtitle="Express your current energetic state or intention to receive a personalized mineral prescription." 
                center
                serifItalic
              />
              <div className="bg-white p-2 rounded-[5rem] shadow-2xl border border-stone-100 mt-12 overflow-hidden relative group">
                 <div className="absolute inset-0 bg-indigo-50/20 blur-3xl pointer-events-none group-hover:bg-indigo-100/30 transition-colors"></div>
                 <div className="bg-white rounded-[4.8rem] p-16 border border-stone-50 relative z-10">
                   <p className="text-center text-stone-300 text-xl mb-12 serif italic leading-relaxed">
                     "Close your eyes, ground your energy into the earth below, and breathe. Describe the resonance you wish to invite or the blockage you wish to clear."
                   </p>
                   <ConsultationWrapper />
                 </div>
              </div>
            </section>

            {/* SUPPORTING MODULES GRID */}
            <section className="bg-stone-50 py-32 rounded-[5rem]">
               <div className="max-w-7xl mx-auto px-6">
                  <div className="mb-20">
                    <SectionTitle 
                      title="Mineral Records" 
                      subtitle="Supporting systems to analyze, maintain, and understand your crystal's resonance." 
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
                     <div onClick={() => setCurrentPage('scanner')} className="cursor-pointer group">
                        <div className="bg-white p-12 rounded-[4rem] border border-stone-100 shadow-sm group-hover:shadow-2xl transition-all h-full">
                           <div className="flex justify-between items-start mb-8">
                             <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-3xl">📸</div>
                             <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Tool: Alchemist Lens</span>
                           </div>
                           <h3 className="text-3xl font-black text-stone-900 mb-4 serif italic">Visual Identification</h3>
                           <p className="text-stone-500 text-lg leading-relaxed mb-8">Utilize machine vision to identify unknown specimens and reveal their historical and vibrational profile.</p>
                           <span className="text-indigo-600 font-black text-xs uppercase tracking-widest group-hover:translate-x-2 inline-block transition-transform">Initialize Scanner →</span>
                        </div>
                     </div>
                     <MoonDashboard />
                  </div>
                  
                  <ChakraSection />
               </div>
            </section>
          </div>
        )}

        {currentPage === 'scanner' && <CrystalScanner />}
        {currentPage === 'methods' && (
          <div className="max-w-7xl mx-auto py-24 px-6">
             <SectionTitle title="Sacred Protocols" subtitle="Ancient techniques to cleanse, charge, and maintain crystal vibrations." center />
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
               {METHODS.map(m => (
                 <div key={m.id} className="bg-white p-16 rounded-[4rem] border border-stone-100 shadow-sm hover:shadow-2xl transition-all group relative overflow-hidden">
                   <div className="relative z-10">
                    <h3 className="text-5xl font-black mb-6 text-stone-900 group-hover:text-indigo-600 transition-colors serif italic">{m.title}</h3>
                    <p className="text-stone-500 mb-12 text-xl leading-relaxed serif">{m.description}</p>
                    <div className="space-y-6">
                      {m.howTo.map((step, i) => (
                        <div key={i} className="flex gap-6 items-start">
                          <span className="w-10 h-10 bg-indigo-50 text-indigo-600 shrink-0 rounded-2xl flex items-center justify-center text-sm font-black italic">{i+1}</span>
                          <p className="text-stone-700 text-lg font-medium pt-1 serif leading-snug">{step}</p>
                        </div>
                      ))}
                    </div>
                   </div>
                   <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-stone-50 rounded-full blur-3xl group-hover:bg-indigo-50 transition-colors"></div>
                 </div>
               ))}
             </div>
          </div>
        )}
      </main>

      <footer className="bg-stone-950 text-stone-500 pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-20">
            <div className="lg:col-span-5">
              <div className="text-white text-4xl font-black mb-8 serif">CrystalEcho</div>
              <p className="max-w-md text-xl text-stone-500 leading-relaxed serif italic">Elevating human consciousness through the silent, eternal wisdom of the mineral kingdom. A companion for the modern soul.</p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
               <div>
                  <h5 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-8">Protocols</h5>
                  <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
                    <li><button onClick={() => setCurrentPage('home')} className="hover:text-white transition-colors">The Oracle</button></li>
                    <li><button onClick={() => setCurrentPage('scanner')} className="hover:text-white transition-colors">Alchemist Lens</button></li>
                    <li><button onClick={() => setCurrentPage('methods')} className="hover:text-white transition-colors">Ritual Records</button></li>
                  </ul>
               </div>
               <div>
                  <h5 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-8">Knowledge</h5>
                  <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
                    <li><a href="#" className="hover:text-white transition-colors">Geology</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Vibrations</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Ethics</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Safety</a></li>
                  </ul>
               </div>
               <div className="col-span-2 md:col-span-1">
                  <h5 className="text-white text-[10px] font-black uppercase tracking-[0.3em] mb-8">Newsletter</h5>
                  <div className="flex gap-2">
                     <input type="email" placeholder="Energy Updates" className="bg-stone-900 border-none rounded-xl px-4 py-2 text-xs w-full focus:ring-1 focus:ring-indigo-500 transition-all outline-none" />
                     <button className="bg-indigo-600 text-white p-2 rounded-xl">✦</button>
                  </div>
               </div>
            </div>
          </div>
          <div className="pt-12 border-t border-stone-900 flex flex-col md:flex-row justify-between items-center gap-6">
             <p className="text-[10px] font-black text-stone-800 uppercase tracking-widest">&copy; 2025 CrystalEcho Labs — All Rights Reserved</p>
             <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest">
                <a href="#" className="hover:text-white transition-colors">Privacy</a>
                <a href="#" className="hover:text-white transition-colors">Terms</a>
                <a href="#" className="hover:text-white transition-colors">Resonance</a>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
