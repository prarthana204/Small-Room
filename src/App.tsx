import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, X, Phone, Mail, BookOpen, Music, 
  Volume2, VolumeX, Copy, Check, Share2, Sparkles, 
  User, Calendar, Quote, Play, Pause, ChevronRight
} from "lucide-react";
import { POEMS, SONGS } from "./data";
import { Poem, Song } from "./types";
import { AmbientSynth } from "./utils/audio";

const bgImageDesktop = "/src/assets/images/small_room_bg_1784588464621.jpg";
const bgImageMobile = "/src/assets/images/mobile_bg_1784589249933.jpg";

// Initialize the ambient audio engine
const synth = new AmbientSynth();

// Beautiful Leaf Doodle component matching the hand-drawn elements in the image
const LeafVine = () => (
  <svg 
    className="w-16 h-8 text-emerald-800 opacity-70 hover:opacity-100 transition-opacity duration-300" 
    viewBox="0 0 120 40" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M5 32 Q 40 20, 115 12" />
    {/* Leaf 1 */}
    <path d="M22 25 C 16 16, 26 12, 27 22 C 28 31, 18 31, 22 25 Z" fill="currentColor" fillOpacity="0.25" />
    {/* Leaf 2 */}
    <path d="M42 20 C 40 10, 50 7, 48 18 C 46 27, 38 26, 42 20 Z" fill="currentColor" fillOpacity="0.25" />
    {/* Leaf 3 */}
    <path d="M65 17 C 67 7, 77 6, 73 16 C 69 24, 63 22, 65 17 Z" fill="currentColor" fillOpacity="0.25" />
    {/* Leaf 4 */}
    <path d="M88 14 C 92 5, 100 6, 95 14 C 90 20, 85 18, 88 14 Z" fill="currentColor" fillOpacity="0.25" />
    {/* Little side branch sprout */}
    <path d="M35 24 Q 42 32, 36 34 Q 30 30, 35 24" fill="currentColor" fillOpacity="0.2" />
    <path d="M58 20 Q 65 28, 59 30 Q 53 26, 58 20" fill="currentColor" fillOpacity="0.2" />
    <path d="M80 16 Q 87 24, 81 26 Q 75 22, 80 16" fill="currentColor" fillOpacity="0.2" />
  </svg>
);

export default function App() {
  // Application states
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [selectedPoem, setSelectedPoem] = useState<Poem | null>(null);
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAmbientPlaying, setIsAmbientPlaying] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  
  // Reader Modal States
  const [languageMode, setLanguageMode] = useState<"both" | "bn" | "en">("both");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [recitationPlaying, setRecitationPlaying] = useState(false);
  const [waveformBars, setWaveformBars] = useState<number[]>([]);
  
  // Song player States
  const [songPlaying, setSongPlaying] = useState(false);
  const [songProgress, setSongProgress] = useState(0);

  // Simulated live audio visualization bars
  useEffect(() => {
    let interval: any;
    if (recitationPlaying || songPlaying) {
      interval = setInterval(() => {
        const bars = Array.from({ length: 28 }, () => Math.floor(Math.random() * 80) + 10);
        setWaveformBars(bars);
      }, 100);
    } else {
      setWaveformBars(Array.from({ length: 28 }, () => 15));
    }
    return () => clearInterval(interval);
  }, [recitationPlaying, songPlaying]);

  // Song simulated progress bar
  useEffect(() => {
    let timer: any;
    if (songPlaying) {
      timer = setInterval(() => {
        setSongProgress((prev) => {
          if (prev >= 100) {
            setSongPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [songPlaying]);

  // Toggle relaxing ambient synthesiser
  const handleToggleAmbient = () => {
    const nextState = !isAmbientPlaying;
    synth.toggle(nextState);
    setIsAmbientPlaying(nextState);
  };

  // Copy to Clipboard helper
  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div 
      className="min-h-screen relative flex flex-col justify-between font-sans text-neutral-800 antialiased overflow-x-hidden selection:bg-emerald-900/20 selection:text-emerald-950"
      style={{
        backgroundImage: `url(${isMobile ? bgImageMobile : bgImageDesktop})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed"
      }}
      id="main-container"
    >
      {/* Dynamic Warm Vignette & Grain Overlay to capture the cozy cottagecore style */}
      <div className="absolute inset-0 bg-radial-[circle_at_center,rgba(253,251,247,0.15)_0%,rgba(27,67,50,0.25)_100%] pointer-events-none z-0" />
      <div className="absolute inset-0 bg-emerald-950/5 backdrop-contrast-105 pointer-events-none z-0" />

      {/* Main Container: Centered Column like an elegant vertical journal scroll */}
      <main className="w-full max-w-2xl mx-auto px-4 md:px-6 py-6 relative z-10 flex-grow flex flex-col justify-between">
        
        {/* Top Header Row with Menu Button */}
        <header className="flex justify-between items-center w-full pt-2 pb-6" id="site-header">
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="p-2.5 rounded-full bg-white/30 backdrop-blur-md border border-white/40 hover:bg-white/50 active:bg-white/60 transition-all duration-300 shadow-sm cursor-pointer group"
            title="Open Menu"
            id="menu-toggle-btn"
          >
            <Menu className="w-5 h-5 text-emerald-900 group-hover:scale-110 transition-transform" />
          </button>

          {/* Quick toggle for immersive Ambient Sound in upper right */}
          <button
            onClick={handleToggleAmbient}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-full backdrop-blur-md border transition-all duration-300 text-xs font-medium cursor-pointer shadow-sm ${
              isAmbientPlaying 
                ? "bg-emerald-800/20 border-emerald-600/40 text-emerald-900 animate-pulse" 
                : "bg-white/30 border-white/40 text-neutral-700 hover:bg-white/50"
            }`}
            id="ambient-toggle-btn"
          >
            {isAmbientPlaying ? (
              <>
                <Volume2 className="w-4 h-4 text-emerald-800" />
                <span>Ambient On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-neutral-600" />
                <span>Ambient Off</span>
              </>
            )}
          </button>
        </header>

        {/* Brand & Main Title Section */}
        <section className="text-center mb-10 flex flex-col items-center justify-center" id="hero-section">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full max-w-lg px-6 py-6 md:py-8 rounded-3xl bg-white/25 backdrop-blur-md border border-white/35 shadow-sm flex flex-col items-center justify-center text-center"
          >
            <motion.h1 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-serif font-semibold text-5xl md:text-6xl text-emerald-950 tracking-tight leading-tight select-none mb-3 drop-shadow-xs filter contrast-125"
              id="app-title"
            >
              Small Room
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="font-handwritten text-2xl md:text-[27px] text-emerald-900/90 tracking-wide font-medium max-w-md px-2 leading-snug drop-shadow-xs"
              id="app-subtitle"
            >
              When my thoughts want to come out loudly, I just write them here...
            </motion.p>
          </motion.div>
        </section>

        {/* Section: Author & About Button */}
        <section className="flex justify-center mb-12" id="about-section">
          <button
            onClick={() => setIsAboutOpen(true)}
            className="px-6 py-3.5 rounded-full bg-white/20 hover:bg-white/35 active:bg-white/45 backdrop-blur-md border border-white/30 text-emerald-950 font-serif text-xl font-medium shadow-sm hover:shadow-md transition-all duration-300 flex items-center gap-2.5 cursor-pointer"
            id="about-author-btn"
          >
            <User className="w-4.5 h-4.5 text-emerald-900" />
            <span>Author & About</span>
          </button>
        </section>

        {/* Section: Poems */}
        <section className="mb-14" id="poems-section">
          <div className="flex items-center justify-start gap-2 mb-6 ml-2">
            {/* Elegant SVG Vine on the left */}
            <LeafVine />
            <h2 className="font-serif text-[28px] md:text-3xl text-emerald-950 font-medium tracking-wide">
              Poems
            </h2>
          </div>

          {/* Grid layout precisely matching the original rows */}
          <div className="flex flex-col gap-3" id="poems-grid">
            {/* Row 1: Hayto, Baishamya, Jhor */}
            <div className="grid grid-cols-3 gap-2.5">
              {POEMS.slice(0, 3).map((poem) => (
                <button
                  key={poem.id}
                  onClick={() => { setSelectedPoem(poem); setLanguageMode("both"); }}
                  className="px-3 py-3 rounded-2xl bg-white/12 hover:bg-white/25 active:bg-white/30 backdrop-blur-md border border-white/18 hover:border-white/30 transition-all duration-300 text-center flex flex-col justify-center items-center shadow-xs cursor-pointer group"
                  id={`poem-btn-${poem.id}`}
                >
                  <span className="font-sans text-[15px] font-semibold text-emerald-950 group-hover:scale-[1.03] transition-transform duration-300 leading-tight">
                    {poem.titleEn}({poem.titleBn})
                  </span>
                  <span className="text-[10px] text-neutral-800/70 mt-1 font-sans">
                    {poem.date}
                  </span>
                </button>
              ))}
            </div>

            {/* Row 2: Samoyik, Kureghor, Jodi Tumi */}
            <div className="grid grid-cols-3 gap-2.5">
              {POEMS.slice(3, 6).map((poem) => (
                <button
                  key={poem.id}
                  onClick={() => { setSelectedPoem(poem); setLanguageMode("both"); }}
                  className={`px-3 py-3 rounded-2xl bg-white/12 hover:bg-white/25 active:bg-white/30 backdrop-blur-md border border-white/18 hover:border-white/30 transition-all duration-300 text-center flex flex-col justify-center items-center shadow-xs cursor-pointer group ${
                    (poem.id === 'samoyik' || poem.id === 'kureghor') ? 'max-[480px]:px-1' : ''
                  }`}
                  id={`poem-btn-${poem.id}`}
                >
                  <span className={`font-sans font-semibold text-emerald-950 group-hover:scale-[1.03] transition-transform duration-300 leading-tight ${
                    (poem.id === 'samoyik' || poem.id === 'kureghor') 
                      ? 'text-[11px] min-[360px]:text-[12px] min-[400px]:text-[13px] sm:text-[15px] tracking-tighter whitespace-nowrap' 
                      : 'text-[15px]'
                  }`}>
                    {poem.titleEn}({poem.titleBn})
                  </span>
                  <span className="text-[10px] text-neutral-800/70 mt-1 font-sans">
                    {poem.date}
                  </span>
                </button>
              ))}
            </div>

            {/* Row 3: Aj Barshay, Ami Ar Balcony */}
            <div className="grid grid-cols-2 gap-2.5">
              {POEMS.slice(6, 8).map((poem) => (
                <button
                  key={poem.id}
                  onClick={() => { setSelectedPoem(poem); setLanguageMode("both"); }}
                  className="px-4 py-3 rounded-2xl bg-white/12 hover:bg-white/25 active:bg-white/30 backdrop-blur-md border border-white/18 hover:border-white/30 transition-all duration-300 text-center flex flex-col justify-center items-center shadow-xs cursor-pointer group"
                  id={`poem-btn-${poem.id}`}
                >
                  <span className="font-sans text-[15px] font-semibold text-emerald-950 group-hover:scale-[1.02] transition-transform duration-300 leading-tight">
                    {poem.titleEn}({poem.titleBn})
                  </span>
                  <span className="text-[10px] text-neutral-800/70 mt-1 font-sans">
                    {poem.date}
                  </span>
                </button>
              ))}
            </div>

            {/* Row 4: Ekta Dirgha Bachhor Por */}
            <div className="w-full">
              {POEMS.slice(8, 9).map((poem) => (
                <button
                  key={poem.id}
                  onClick={() => { setSelectedPoem(poem); setLanguageMode("both"); }}
                  className="w-full px-5 py-3.5 rounded-2xl bg-white/12 hover:bg-white/25 active:bg-white/30 backdrop-blur-md border border-white/18 hover:border-white/30 transition-all duration-300 text-center flex flex-col justify-center items-center shadow-xs cursor-pointer group"
                  id={`poem-btn-${poem.id}`}
                >
                  <span className="font-sans text-[15px] font-semibold text-emerald-950 group-hover:scale-[1.01] transition-transform duration-300 leading-tight">
                    {poem.titleEn} ({poem.titleBn})
                  </span>
                  <span className="text-[10px] text-neutral-800/70 mt-1 font-sans">
                    {poem.date}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Songs */}
        <section className="mb-14" id="songs-section">
          <div className="flex items-center justify-start gap-2 mb-6 ml-2">
            <LeafVine />
            <h2 className="font-serif text-[28px] md:text-3xl text-emerald-950 font-medium tracking-wide">
              Songs
            </h2>
          </div>

          {/* Grid layout matching the original layout perfectly */}
          <div className="flex flex-col gap-3" id="songs-grid">
            {/* Row 1: Alap Hok, Asche Mayer Pododhbani */}
            <div className="grid grid-cols-2 gap-2.5">
              {SONGS.slice(0, 2).map((song) => (
                <button
                  key={song.id}
                  onClick={() => { setSelectedSong(song); setSongPlaying(false); setSongProgress(0); }}
                  className="px-4 py-3.5 rounded-2xl bg-white/12 hover:bg-white/25 active:bg-white/30 backdrop-blur-md border border-white/18 hover:border-white/30 transition-all duration-300 text-center flex flex-col justify-center items-center shadow-xs cursor-pointer group"
                  id={`song-btn-${song.id}`}
                >
                  <span className="font-sans text-[15px] font-semibold text-emerald-950 group-hover:scale-[1.02] transition-transform duration-300 leading-tight">
                    {song.titleEn} ({song.titleBn})
                  </span>
                  <span className="text-[10px] text-neutral-800/70 mt-1 font-sans">
                    {song.date}
                  </span>
                </button>
              ))}
            </div>

            {/* Row 2: Kichu Bilin Muhurto, Asche Mayer Gondho */}
            <div className="grid grid-cols-2 gap-2.5">
              {SONGS.slice(2, 4).map((song) => (
                <button
                  key={song.id}
                  onClick={() => { setSelectedSong(song); setSongPlaying(false); setSongProgress(0); }}
                  className="px-4 py-3.5 rounded-2xl bg-white/12 hover:bg-white/25 active:bg-white/30 backdrop-blur-md border border-white/18 hover:border-white/30 transition-all duration-300 text-center flex flex-col justify-center items-center shadow-xs cursor-pointer group"
                  id={`song-btn-${song.id}`}
                >
                  <span className="font-sans text-[15px] font-semibold text-emerald-950 group-hover:scale-[1.02] transition-transform duration-300 leading-tight">
                    {song.titleEn} ({song.titleBn})
                  </span>
                  <span className="text-[10px] text-neutral-800/70 mt-1 font-sans">
                    {song.date}
                  </span>
                </button>
              ))}
            </div>

            {/* Row 3: Eso Sharat Kaler Rani */}
            <div className="w-full">
              {SONGS.slice(4, 5).map((song) => (
                <button
                  key={song.id}
                  onClick={() => { setSelectedSong(song); setSongPlaying(false); setSongProgress(0); }}
                  className="w-full px-5 py-4 rounded-2xl bg-white/12 hover:bg-white/25 active:bg-white/30 backdrop-blur-md border border-white/18 hover:border-white/30 transition-all duration-300 text-center flex flex-col justify-center items-center shadow-xs cursor-pointer group"
                  id={`song-btn-${song.id}`}
                >
                  <span className="font-sans text-[15px] font-semibold text-emerald-950 group-hover:scale-[1.01] transition-transform duration-300 leading-tight">
                    {song.titleEn} ({song.titleBn})
                  </span>
                  <span className="text-[10px] text-neutral-800/70 mt-1 font-sans">
                    {song.date}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Footer with exactly correct image texts and links */}
        <footer className="mt-auto pt-8 flex flex-col items-center justify-center text-center w-full" id="site-footer">
          <div className="w-full max-w-lg px-6 py-6 rounded-3xl bg-white/25 backdrop-blur-md border border-white/35 shadow-sm flex flex-col items-center justify-center text-center gap-4">
            <p className="font-handwritten text-[22px] text-emerald-950/90 font-medium leading-relaxed max-w-lg">
              I would love to have feedbacks from you all about my creations & here is my contact info-
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 w-full justify-center">
              {/* Phone Link */}
              <a 
                href="tel:7439829094"
                className="flex items-center gap-2.5 px-4.5 py-2.5 rounded-full bg-white/30 hover:bg-white/45 active:bg-white/55 backdrop-blur-md border border-white/30 shadow-2xs hover:shadow-xs transition-all duration-300 text-sm font-semibold text-emerald-950 group"
                id="phone-link"
              >
                <span className="p-1 rounded-full bg-emerald-800/15 group-hover:bg-emerald-800/25 transition-colors">
                  <Phone className="w-4 h-4 text-emerald-900" />
                </span>
                <span>7439829094</span>
              </a>

              {/* Email Link */}
              <a 
                href="mailto:itsprarthana01@gmail.com"
                className="flex items-center gap-2.5 px-4.5 py-2.5 rounded-full bg-white/30 hover:bg-white/45 active:bg-white/55 backdrop-blur-md border border-white/30 shadow-2xs hover:shadow-xs transition-all duration-300 text-sm font-semibold text-emerald-950 group"
                id="email-link"
              >
                <span className="p-1 rounded-full bg-emerald-800/15 group-hover:bg-emerald-800/25 transition-colors">
                  <Mail className="w-4 h-4 text-emerald-900" />
                </span>
                <span>itsprarthana01@gmail.com</span>
              </a>
            </div>
          </div>
        </footer>

      </main>

      {/* DRAWER: Sidebar Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-emerald-950/45 backdrop-blur-xs z-40 cursor-pointer"
              id="menu-backdrop"
            />

            {/* Drawer Body */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="fixed top-0 bottom-0 left-0 w-80 max-w-[85vw] bg-[#fcf9f2]/95 backdrop-blur-lg border-r border-emerald-950/10 shadow-2xl z-50 p-6 flex flex-col justify-between"
              id="menu-drawer"
            >
              <div>
                <div className="flex justify-between items-center mb-8">
                  <h3 className="font-serif font-bold text-2xl text-emerald-950">
                    Small Room
                  </h3>
                  <button 
                    onClick={() => setIsMenuOpen(false)}
                    className="p-1.5 rounded-full hover:bg-emerald-900/10 text-emerald-900/80 transition-colors cursor-pointer"
                    id="menu-close-btn"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Ambient controls */}
                  <div className="p-4 rounded-2xl bg-emerald-900/5 border border-emerald-900/10">
                    <h4 className="font-serif text-sm font-bold text-emerald-950 mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-emerald-800 animate-spin" style={{ animationDuration: "3s" }} />
                      <span>Cozy Audio Space</span>
                    </h4>
                    <p className="text-xs text-neutral-600 mb-3.5 leading-relaxed">
                      Toggle a soft custom synthesized rain noise and acoustic chord drone.
                    </p>
                    <button
                      onClick={handleToggleAmbient}
                      className={`w-full py-2 px-3.5 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        isAmbientPlaying 
                          ? "bg-emerald-800 text-white shadow-xs" 
                          : "bg-white hover:bg-neutral-100 text-neutral-800 border border-neutral-200"
                      }`}
                    >
                      {isAmbientPlaying ? (
                        <>
                          <Volume2 className="w-4 h-4" />
                          <span>Stop Ambient Sound</span>
                        </>
                      ) : (
                        <>
                          <VolumeX className="w-4 h-4" />
                          <span>Play Ambient Sound</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Navigation / Actions */}
                  <div className="space-y-2">
                    <button
                      onClick={() => { setIsMenuOpen(false); setIsAboutOpen(true); }}
                      className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-emerald-900/5 text-emerald-950 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <User className="w-4 h-4 text-emerald-800" />
                        <span>Author Bio & About</span>
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Developer / Credits Footnote */}
              <div className="pt-4 border-t border-emerald-900/10 text-[11px] text-neutral-600/70 leading-relaxed">
                <p>Designed with warm organic textures, delicate serif headings, and dynamic glassmorphism portals.</p>
                <p className="mt-1 font-semibold">© 2026 Small Room • Prarthana Mukherjee</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* MODAL: About & Author Info */}
      <AnimatePresence>
        {isAboutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAboutOpen(false)}
              className="absolute inset-0 bg-emerald-950/50 backdrop-blur-xs cursor-pointer"
              id="about-backdrop"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-[#fdfbf7] border border-white/20 shadow-2xl rounded-3xl p-6 md:p-8 w-full max-w-lg relative z-10 max-h-[90vh] overflow-y-auto"
              id="about-modal-content"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsAboutOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-neutral-200/50 text-neutral-800 transition-colors cursor-pointer"
                id="about-close-btn"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Author Photo Placeholder / Avatar */}
              <div className="flex flex-col items-center text-center mb-6 mt-2">
                <div className="w-20 h-20 rounded-full bg-emerald-900/10 border border-emerald-900/20 flex items-center justify-center mb-4 text-emerald-900 shadow-inner">
                  <User className="w-10 h-10" />
                </div>
                
                <h3 className="font-serif font-bold text-2xl text-emerald-950">
                  Prarthana Mukherjee
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800/80 mt-1">
                  Poet & Songwriter
                </p>
              </div>

              {/* Biography Statement */}
              <div className="space-y-4 text-neutral-800 leading-relaxed text-sm">
                <p className="italic text-center text-neutral-600 font-serif">
                  "When my thoughts want to come out loudly, I just write them here..."
                </p>
                <p>
                  Welcome to my <strong>Small Room</strong>. This space is my quiet personal sanctuary, created to hold the thoughts, feelings, and sudden inspirations that demand a voice on silent nights.
                </p>
                <p>
                  Writing Bengali poetry and writing/composing songs are my personal ways of finding harmony in this bustling world. Each composition presented here is a small, carefully preserved fragment of my soul, written during transient rainy seasons, autumn festivals, or quiet afternoons spent staring from a balcony.
                </p>
                <p>
                  I'm deeply grateful to have you here reading my creations. Please feel free to reach out via email or phone. I would love to hear how these verses resonated with you!
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-emerald-900/10 flex flex-col gap-2">
                <div className="flex items-center gap-3 text-xs text-neutral-700">
                  <Mail className="w-4 h-4 text-emerald-800" />
                  <span>itsprarthana01@gmail.com</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-neutral-700">
                  <Phone className="w-4 h-4 text-emerald-800" />
                  <span>7439829094</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: Poem Reader */}
      <AnimatePresence>
        {selectedPoem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setSelectedPoem(null); setRecitationPlaying(false); }}
              className="absolute inset-0 bg-emerald-950/60 backdrop-blur-xs cursor-pointer"
              id="poem-backdrop"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-[#fdfbf7]/98 backdrop-blur-lg border border-white/20 shadow-2xl rounded-3xl p-5 md:p-8 w-full max-w-xl relative z-10 max-h-[90vh] flex flex-col justify-between"
              id="poem-reader-modal"
            >
              {/* Close and Actions Header */}
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-emerald-800" />
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-800/80">Poem Reader</span>
                </div>
                <div className="flex items-center gap-1">
                  {/* Copy Button */}
                  <button
                    onClick={() => handleCopyText(`${selectedPoem.titleBn}\n\n${selectedPoem.contentBn}\n\n---\nTranslation:\n${selectedPoem.contentEn}`, "poem")}
                    className="p-2 rounded-full hover:bg-emerald-900/5 text-emerald-900/80 transition-colors relative cursor-pointer"
                    title="Copy Poem Text"
                  >
                    {copiedId === "poem" ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <button 
                    onClick={() => { setSelectedPoem(null); setRecitationPlaying(false); }}
                    className="p-1.5 rounded-full hover:bg-neutral-200/50 text-neutral-800 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Title & Metadata */}
              <div className="text-center mb-4">
                <h3 className="font-serif font-bold text-2xl md:text-3xl text-emerald-950">
                  {selectedPoem.titleEn} / {selectedPoem.titleBn}
                </h3>
                <div className="flex items-center justify-center gap-4 mt-2 text-xs text-neutral-700/60">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{selectedPoem.date}</span>
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-800/30" />
                  <span className="capitalize">{selectedPoem.theme}</span>
                </div>
              </div>

              {/* Language Switch Tab Bar */}
              <div className="flex justify-center mb-5">
                <div className="bg-emerald-950/5 p-1 rounded-full flex gap-1 text-xs">
                  <button 
                    onClick={() => setLanguageMode("both")}
                    className={`px-4 py-1.5 rounded-full font-semibold cursor-pointer transition-colors ${languageMode === "both" ? "bg-white text-emerald-950 shadow-xs" : "text-neutral-600 hover:text-neutral-800"}`}
                  >
                    Side-by-Side
                  </button>
                  <button 
                    onClick={() => setLanguageMode("bn")}
                    className={`px-4 py-1.5 rounded-full font-semibold cursor-pointer transition-colors ${languageMode === "bn" ? "bg-white text-emerald-950 shadow-xs" : "text-neutral-600 hover:text-neutral-800"}`}
                  >
                    বাংলা
                  </button>
                  <button 
                    onClick={() => setLanguageMode("en")}
                    className={`px-4 py-1.5 rounded-full font-semibold cursor-pointer transition-colors ${languageMode === "en" ? "bg-white text-emerald-950 shadow-xs" : "text-neutral-600 hover:text-neutral-800"}`}
                  >
                    English
                  </button>
                </div>
              </div>

              {/* Poem Scrollable Text Body */}
              <div className="flex-grow overflow-y-auto px-2 md:px-4 py-4 mb-6 bg-white/20 border border-emerald-900/5 rounded-2xl min-h-[160px] max-h-[45vh]">
                <div className={`grid gap-6 ${languageMode === "both" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}>
                  
                  {/* Bengali Column */}
                  {(languageMode === "both" || languageMode === "bn") && (
                    <div className="space-y-4 text-center md:text-left">
                      <h4 className="text-xs font-bold text-emerald-900 mb-2 uppercase tracking-widest text-center border-b border-emerald-900/5 pb-1">বাংলা</h4>
                      <p className="font-sans text-lg text-neutral-900 leading-loose whitespace-pre-wrap font-medium text-center">
                        {selectedPoem.contentBn}
                      </p>
                    </div>
                  )}

                  {/* English Column */}
                  {(languageMode === "both" || languageMode === "en") && (
                    <div className="space-y-4 text-center md:text-left border-t md:border-t-0 md:border-l border-neutral-200/50 pt-6 md:pt-0 md:pl-6">
                      <h4 className="text-xs font-bold text-emerald-900 mb-2 uppercase tracking-widest text-center border-b border-emerald-900/5 pb-1">English</h4>
                      <p className="font-serif text-[15px] italic text-neutral-800 leading-relaxed whitespace-pre-wrap text-center">
                        {selectedPoem.contentEn}
                      </p>
                    </div>
                  )}

                </div>
              </div>

              {/* Immersive Audio Visualizer Footer */}
              <div className="p-4 rounded-2xl bg-emerald-950/5 border border-emerald-950/5 flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-emerald-950 flex items-center gap-1.5">
                    <Quote className="w-3.5 h-3.5 text-emerald-800" />
                    <span>Poetry Recitation Player</span>
                  </span>
                  <span className="text-neutral-600/70">{recitationPlaying ? "Reading aloud..." : "Paused"}</span>
                </div>
                
                <div className="flex items-center gap-4">
                  {/* Play Button */}
                  <button
                    onClick={() => setRecitationPlaying(!recitationPlaying)}
                    className="w-10 h-10 rounded-full bg-emerald-950 hover:bg-emerald-900 text-white flex items-center justify-center transition-all cursor-pointer shadow-sm shrink-0 active:scale-95"
                  >
                    {recitationPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
                  </button>

                  {/* Audio Bars Visualizer */}
                  <div className="flex items-end gap-[2px] h-9 w-full overflow-hidden">
                    {waveformBars.map((h, i) => (
                      <div
                        key={i}
                        className="bg-emerald-800/80 rounded-t-[1px] w-full transition-all duration-100"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: Song Player / Lyric Reader */}
      <AnimatePresence>
        {selectedSong && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setSelectedSong(null); setSongPlaying(false); }}
              className="absolute inset-0 bg-emerald-950/60 backdrop-blur-xs cursor-pointer"
              id="song-backdrop"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-[#fdfbf7]/98 backdrop-blur-lg border border-white/20 shadow-2xl rounded-3xl p-5 md:p-8 w-full max-w-xl relative z-10 max-h-[90vh] flex flex-col justify-between"
              id="song-reader-modal"
            >
              {/* Close and Actions Header */}
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-emerald-800" />
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-800/80">Song Lyric Space</span>
                </div>
                <div className="flex items-center gap-1">
                  {/* Copy Button */}
                  <button
                    onClick={() => handleCopyText(`${selectedSong.titleBn}\n\n${selectedSong.contentBn}\n\n---\nTranslation:\n${selectedSong.contentEn}`, "song")}
                    className="p-2 rounded-full hover:bg-emerald-900/5 text-emerald-900/80 transition-colors relative cursor-pointer"
                    title="Copy Song Lyrics"
                  >
                    {copiedId === "song" ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <button 
                    onClick={() => { setSelectedSong(null); setSongPlaying(false); }}
                    className="p-1.5 rounded-full hover:bg-neutral-200/50 text-neutral-800 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Title & Metadata */}
              <div className="text-center mb-4">
                <h3 className="font-serif font-bold text-2xl md:text-3xl text-emerald-950">
                  {selectedSong.titleEn} / {selectedSong.titleBn}
                </h3>
                <div className="flex items-center justify-center gap-4 mt-2 text-xs text-neutral-700/60">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{selectedSong.date}</span>
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-800/30" />
                  <span className="italic">{selectedSong.tempo || "Soft Melody"}</span>
                </div>
              </div>

              {/* Tab Selector */}
              <div className="flex justify-center mb-5">
                <div className="bg-emerald-950/5 p-1 rounded-full flex gap-1 text-xs">
                  <button 
                    onClick={() => setLanguageMode("both")}
                    className={`px-4 py-1.5 rounded-full font-semibold cursor-pointer transition-colors ${languageMode === "both" ? "bg-white text-emerald-950 shadow-xs" : "text-neutral-600 hover:text-neutral-800"}`}
                  >
                    Side-by-Side
                  </button>
                  <button 
                    onClick={() => setLanguageMode("bn")}
                    className={`px-4 py-1.5 rounded-full font-semibold cursor-pointer transition-colors ${languageMode === "bn" ? "bg-white text-emerald-950 shadow-xs" : "text-neutral-600 hover:text-neutral-800"}`}
                  >
                    বাংলা
                  </button>
                  <button 
                    onClick={() => setLanguageMode("en")}
                    className={`px-4 py-1.5 rounded-full font-semibold cursor-pointer transition-colors ${languageMode === "en" ? "bg-white text-emerald-950 shadow-xs" : "text-neutral-600 hover:text-neutral-800"}`}
                  >
                    English
                  </button>
                </div>
              </div>

              {/* Song Lyrics Scrollable */}
              <div className="flex-grow overflow-y-auto px-2 md:px-4 py-4 mb-6 bg-white/20 border border-emerald-900/5 rounded-2xl min-h-[160px] max-h-[45vh]">
                <div className={`grid gap-6 ${languageMode === "both" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}>
                  
                  {/* Bengali lyrics */}
                  {(languageMode === "both" || languageMode === "bn") && (
                    <div className="space-y-4 text-center md:text-left">
                      <h4 className="text-xs font-bold text-emerald-900 mb-2 uppercase tracking-widest text-center border-b border-emerald-900/5 pb-1">বাংলা লিরিক্স</h4>
                      <p className="font-sans text-lg text-neutral-900 leading-loose whitespace-pre-wrap font-medium text-center">
                        {selectedSong.contentBn}
                      </p>
                    </div>
                  )}

                  {/* English Lyrics */}
                  {(languageMode === "both" || languageMode === "en") && (
                    <div className="space-y-4 text-center md:text-left border-t md:border-t-0 md:border-l border-neutral-200/50 pt-6 md:pt-0 md:pl-6">
                      <h4 className="text-xs font-bold text-emerald-900 mb-2 uppercase tracking-widest text-center border-b border-emerald-900/5 pb-1">English Translation</h4>
                      <p className="font-serif text-[15px] italic text-neutral-800 leading-relaxed whitespace-pre-wrap text-center">
                        {selectedSong.contentEn}
                      </p>
                    </div>
                  )}

                </div>
              </div>

              {/* Immersive Song Player Footer */}
              <div className="p-4 rounded-2xl bg-emerald-950/5 border border-emerald-950/5 flex flex-col gap-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-emerald-950 flex items-center gap-1.5">
                    <Music className="w-3.5 h-3.5 text-emerald-800 animate-bounce" />
                    <span>Acoustic Demo Track Player</span>
                  </span>
                  <span className="text-neutral-600/70">{songPlaying ? "Playing demo instrumental..." : "Paused"}</span>
                </div>
                
                <div className="flex items-center gap-4">
                  {/* Play Button */}
                  <button
                    onClick={() => setSongPlaying(!songPlaying)}
                    className="w-10 h-10 rounded-full bg-emerald-950 hover:bg-emerald-900 text-white flex items-center justify-center transition-all cursor-pointer shadow-sm shrink-0 active:scale-95"
                  >
                    {songPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
                  </button>

                  <div className="w-full flex flex-col gap-1.5">
                    {/* Simulated Timeline slider */}
                    <div className="w-full bg-neutral-300 h-1.5 rounded-full overflow-hidden cursor-pointer relative" onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const clickX = e.clientX - rect.left;
                      const percentage = (clickX / rect.width) * 100;
                      setSongProgress(Math.floor(percentage));
                    }}>
                      <div className="bg-emerald-800 h-full rounded-full transition-all" style={{ width: `${songProgress}%` }} />
                    </div>
                    
                    <div className="flex justify-between text-[10px] text-neutral-500/80">
                      <span>{`0:${songProgress.toString().padStart(2, "0")}`}</span>
                      <span>3:45</span>
                    </div>
                  </div>
                </div>

                {/* Simulated Wave visualization underneath */}
                <div className="flex items-end gap-[1.5px] h-6 w-full overflow-hidden mt-1 opacity-80">
                  {waveformBars.slice(4, 24).map((h, i) => (
                    <div
                      key={i}
                      className="bg-emerald-700/65 rounded-t-[1px] w-full transition-all duration-100"
                      style={{ height: `${h * 0.7}%` }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
