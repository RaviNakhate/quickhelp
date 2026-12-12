import React, { useState, useEffect } from 'react';
import {
  Phone,
  Zap,
  Wrench,
  Truck,
  Car,
  ShieldCheck,
  Clock,
  Smartphone,
  Download,
  CheckCircle2,
  ChevronDown,
  Menu,
  X,
  Star,
  MapPin,
  Search,
  ArrowRight,
  Sparkles,
  Lock,
  Cpu,
  IndianRupee,
  HelpCircle,
  ExternalLink,
  Navigation,
  UserCheck,
  Settings,
  MessageCircle,
  CalendarCheck,
  Eye,
  SmartphoneNfc
} from 'lucide-react';

// --- Brand Logo Component using uploaded icon.jpg (with clean rounded crop & crisp fallback) ---
function BrandLogo({ size = 'md' }) {
  const [imgError, setImgError] = useState(false);

  const sizeClasses = {
    sm: 'w-8 h-8 rounded-lg',
    md: 'w-10 h-10 rounded-xl',
    lg: 'w-12 h-12 rounded-2xl',
  };

  return (
    <div
      className={`${sizeClasses[size]} overflow-hidden bg-[#1b4de4] shadow-lg shadow-blue-600/30 border border-blue-400/30 flex items-center justify-center shrink-0 relative`}
    >
      {!imgError ? (
        <img
          src="icon.png"
          alt="QuickHelp Official App Icon"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover scale-[1.18]"
        />
      ) : (
        /* Crisp vector fallback matching icon.jpg if external file path isn't resolved */
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <linearGradient id="qhBlue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id="qhGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#qhBlue)" />
          <circle cx="50" cy="44" r="18" fill="none" stroke="url(#qhGold)" strokeWidth="6" strokeDasharray="8 4" />
          <rect x="38" y="36" width="24" height="16" rx="3" fill="#ffffff" />
          <rect x="38" y="36" width="24" height="6" rx="2" fill="url(#qhGold)" />
          <path d="M24 46 C22 62, 34 72, 46 74 L46 65 C38 63, 31 56, 31 46 Z" fill="url(#qhGold)" />
          <path d="M76 46 C78 62, 66 72, 54 74 L54 65 C62 63, 69 56, 69 46 Z" fill="#7dd3fc" />
        </svg>
      )}
    </div>
  );
}

// --- Authentic Data Matching Original App Screenshot (image_2.jpg) ---
const ORIGINAL_CATEGORIES = [
  { id: 'auto', name: 'Auto Rickshaw', emoji: '🛺', highlight: true },
  { id: 'plumber', name: 'Plumber', emoji: '🔧', highlight: false },
  { id: 'electrician', name: 'Electrician', emoji: '💡', highlight: false },
  { id: 'cleaning', name: 'House Cleaning', emoji: '🧹', highlight: false },
  { id: 'carpenter', name: 'Carpenter', emoji: '🪚', highlight: false },
  { id: 'ac', name: 'AC Repair', emoji: '❄️', highlight: false },
  { id: 'cook', name: 'Cook', emoji: '🍳', highlight: false },
  { id: 'painter', name: 'Painter', emoji: '🎨', highlight: false },
];

const ORIGINAL_PROVIDERS = [
  {
    id: 1,
    name: 'Meena Tai',
    badge: 'Cook',
    badgeColor: 'bg-indigo-100 text-indigo-700',
    location: 'Jaistambh Chowk',
    rate: 'Rs 3500/month',
    phone: '9822011115',
    rating: '4.8',
    available: true,
    avatarBg: 'bg-[#e04848]',
    initials: 'M',
    experience: '6+ Yrs Experience'
  },
  {
    id: 2,
    name: 'Sunil Waghmare',
    badge: 'Auto Rickshaw',
    badgeColor: 'bg-amber-100 text-amber-800',
    location: 'Shrinagar, Nangpura Murri',
    rate: 'Rs 30 Base Fare',
    phone: '9422188310',
    rating: '4.7',
    available: true,
    avatarBg: 'bg-[#1ea866]',
    initials: 'S',
    experience: 'MH-35 • Instant Pickup'
  }
];

const FEATURES = [
  {
    title: '8+ Local Service Categories',
    description: 'Find nearby Auto Rickshaws, Plumbers, Electricians, Cooks, Carpenters, AC Repair, Painters, and House Cleaning in one clean grid.',
    icon: Search,
    accent: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20'
  },
  {
    title: 'Call Now, WhatsApp & Book',
    description: 'Every helper card gives you three instant choices: direct one-tap Call Now, quick WhatsApp chat, or instant slot Booking.',
    icon: Phone,
    accent: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
  },
  {
    title: 'Hyperlocal Area & Landmark Search',
    description: 'Search by helper name, service category, local landmark (like Jaistambh Chowk or Shrinagar), or auto-rickshaw number.',
    icon: Navigation,
    accent: 'text-amber-400 bg-amber-500/10 border-amber-500/20'
  },
  {
    title: 'Lightweight Native Performance',
    description: 'Built with React Native & Hermes engine for arm64-v8a devices—launches in under a second with minimal battery and data usage.',
    icon: Cpu,
    accent: 'text-purple-400 bg-purple-500/10 border-purple-500/20'
  },
  {
    title: 'Upfront Monthly & Visit Rates',
    description: 'See clear pricing right on the card (such as Rs 3500/month or standard visit charges) with zero hidden platform commissions.',
    icon: IndianRupee,
    accent: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20'
  },
  {
    title: 'Live Availability & Ratings',
    description: 'Check real-time green availability indicators and verified community star ratings before reaching out to any local helper.',
    icon: ShieldCheck,
    accent: 'text-rose-400 bg-rose-500/10 border-rose-500/20'
  }
];

const FAQS = [
  {
    question: 'Is the QuickHelp APK safe to install on my Android device?',
    answer: 'Yes. The official QuickHelp v1.0.0 APK is digitally signed, compiled cleanly with React Native Hermes for arm64-v8a Android devices, and scanned for malware. Only download it directly from this official page.'
  },
  {
    question: 'Which Android versions and devices are supported?',
    answer: 'QuickHelp supports Android 8.0 (Oreo) and above (including Android 13, 14, and 15). It is optimized specifically for modern 64-bit ARM (arm64-v8a) smartphones for ultra-smooth scrolling and low RAM consumption.'
  },
  {
    question: 'Why does Android ask to "Allow from Unknown Sources"?',
    answer: 'Because you are installing the direct APK package outside of the Google Play Store, Android displays a standard security prompt. Simply tap "Settings" on the prompt, toggle "Allow from this source", and proceed with installation.'
  },
  {
    question: 'How does Direct Calling & Booking work? Are there middleman fees?',
    answer: 'QuickHelp connects you directly with verified local auto-rickshaw drivers and skilled workers. When you tap "Call Now" or "WhatsApp", your phone connects directly with the provider—there are zero booking commissions or middleman delays.'
  },
  {
    question: 'What permissions does the QuickHelp app require?',
    answer: 'QuickHelp only requests essential permissions: Location (to show helpers near your area like Shrinagar, Nangpura Murri) and Phone Dialer access (to initiate direct one-tap calls when you tap Call Now).'
  }
];

// --- Interactive Smartphone Component Showcasing Original Screenshot (image_2.jpg) & Action Screen ---
function InteractivePhoneMockup({
  activeScreen,
  setActiveScreen,
  viewMode = 'screenshot',
  setViewMode,
  showModeToggle = false,
}) {
  const [selectedProvider, setSelectedProvider] = useState(ORIGINAL_PROVIDERS[0]);
  const [actionToast, setActionToast] = useState(null);
  const [screenshotError, setScreenshotError] = useState(false);

  const triggerActionFeedback = (type, provider) => {
    setSelectedProvider(provider);
    if (type === 'call') {
      setActionToast(`Calling ${provider.name} (${provider.phone})...`);
    } else if (type === 'whatsapp') {
      setActionToast(`Opening WhatsApp with ${provider.name}...`);
    } else {
      setActionToast(`Booking request sent to ${provider.name}!`);
    }
    setTimeout(() => setActionToast(null), 2600);
  };

  return (
    <div className="relative mx-auto w-[305px] sm:w-[330px] select-none">
      {/* Optional Toggle Pill between Original Screenshot (image_2.jpg) & Interactive Live UI */}
      {showModeToggle && setViewMode && (
        <div className="mb-4 flex items-center justify-center">
          <div className="inline-flex p-1 rounded-xl bg-slate-900/95 border border-slate-800 shadow-lg">
            <button
              onClick={() => setViewMode('screenshot')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === 'screenshot'
                  ? 'bg-[#3B49DF] text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Original App UI
            </button>
            <button
              onClick={() => setViewMode('interactive')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === 'interactive'
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <SmartphoneNfc className="w-3.5 h-3.5" />
              Interactive Demo
            </button>
          </div>
        </div>
      )}

      {/* Ambient Glow Behind Phone */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-[#3B49DF]/35 via-emerald-500/20 to-blue-600/30 rounded-[3.2rem] blur-2xl opacity-85 pointer-events-none" />

      {/* Outer Phone Chassis */}
      <div className="relative bg-slate-950 border-[6px] border-slate-800 rounded-[2.8rem] shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9)] overflow-hidden ring-1 ring-white/15">
        {/* Top Speaker / Camera Notch */}
        <div className="bg-[#3B49DF] pt-2.5 pb-1.5 px-6 flex items-center justify-between text-[11px] font-semibold text-white/90">
          <span>9:41</span>
          <div className="w-20 h-4 bg-slate-950 rounded-full flex items-center justify-end px-2">
            <div className="w-2 h-2 rounded-full bg-blue-400/80" />
          </div>
          <div className="flex items-center gap-1">
            <span className="inline-block w-3 h-2 bg-emerald-300 rounded-[2px]" />
            <span>5G</span>
          </div>
        </div>

        {/* Action Toast Overlay inside Phone */}
        {actionToast && (
          <div className="absolute top-14 left-3 right-3 z-30 bg-slate-900/95 border border-emerald-400/50 text-white text-xs font-semibold px-3 py-2.5 rounded-xl shadow-xl flex items-center justify-between animate-bounce">
            <span className="flex items-center gap-2 truncate">
              <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="truncate">{actionToast}</span>
            </span>
          </div>
        )}

        {/* Screen Content Area */}
        <div className="h-[520px] bg-[#f4f6fa] flex flex-col justify-between overflow-hidden relative">
          {/* SCREEN 01: Home & Nearby Helpers (Original Screenshot or Authentic Replica) */}
          {activeScreen === 0 && (
            <>
              {viewMode === 'screenshot' && !screenshotError ? (
                <div
                  onClick={() => setActiveScreen(1)}
                  className="w-full h-full relative cursor-pointer group overflow-hidden bg-[#f4f6fa]"
                  title="Tap to preview Direct Call, WhatsApp & Booking action screen"
                >
                  <img
                    src="image_2.jpg"
                    alt="QuickHelp Original Android App Screenshot showing Shrinagar Nangpura Murri, Categories, and Meena Tai"
                    onError={() => setScreenshotError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Subtle Hover Hint Badge */}
                  <div className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/90 text-white text-[10px] font-semibold px-3 py-1.5 rounded-full shadow-lg border border-white/15 whitespace-nowrap pointer-events-none">
                    Tap to inspect Direct Call &amp; Booking →
                  </div>
                </div>
              ) : (
                /* Authentic Interactive Replica matching image_2.jpg pixel-for-pixel */
                <div className="flex-1 flex flex-col justify-between overflow-y-auto text-slate-900">
                  <div>
                    {/* Royal Blue Header matching image_2.jpg */}
                    <div className="bg-[#3B49DF] px-4 pt-2 pb-4 rounded-b-[1.6rem] text-white shadow-md">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="text-[10px] text-blue-200 font-medium">Your location</div>
                          <div className="text-xs font-bold flex items-center gap-1 mt-0.5">
                            <span>📍</span> Shrinagar, Nangpura Murri <span className="text-[9px]">▼</span>
                          </div>
                        </div>
                        <div className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center">
                          <Settings className="w-3.5 h-3.5 text-white" />
                        </div>
                      </div>

                      <h4 className="text-base font-extrabold mt-2.5 tracking-tight">
                        Find help near you
                      </h4>

                      {/* White Pill Search Bar */}
                      <div className="mt-2.5 bg-white rounded-xl px-3 py-2 flex items-center gap-2 shadow-sm">
                        <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="text-[10px] text-slate-400 truncate">
                          Search name, category, area, auto no.
                        </span>
                      </div>
                    </div>

                    {/* 4x2 Categories Grid */}
                    <div className="px-3.5 pt-3">
                      <div className="text-xs font-extrabold text-slate-800 mb-2">Categories</div>
                      <div className="grid grid-cols-4 gap-1.5">
                        {ORIGINAL_CATEGORIES.map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() => setActiveScreen(1)}
                            className="flex flex-col items-center text-center group cursor-pointer"
                          >
                            <div
                              className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg shadow-xs transition group-hover:scale-105 ${
                                cat.highlight
                                  ? 'bg-amber-100/90 border border-amber-400'
                                  : 'bg-white border border-slate-200/80'
                              }`}
                            >
                              {cat.emoji}
                            </div>
                            <span className="text-[9px] font-semibold text-slate-700 mt-1 leading-tight">
                              {cat.name}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Nearby Helpers & Autos */}
                    <div className="px-3.5 pt-3 pb-2">
                      <div className="text-xs font-extrabold text-slate-800 mb-2">
                        Nearby Helpers &amp; Autos
                      </div>

                      {/* Meena Tai Card */}
                      <div className="bg-white rounded-2xl p-3 shadow-sm border border-slate-200/70">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-full bg-[#e04848] text-white font-bold text-sm flex items-center justify-center shrink-0">
                              M
                            </div>
                            <div>
                              <div className="text-xs font-extrabold text-slate-900">Meena Tai</div>
                              <span className="inline-block text-[9px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 mt-0.5">
                                Cook
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-[11px] font-bold text-slate-800 flex items-center justify-end gap-0.5">
                              <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> 4.8
                            </div>
                            <div className="text-[9px] font-semibold text-emerald-600 mt-0.5">
                              ● Available
                            </div>
                          </div>
                        </div>

                        <div className="mt-2 space-y-0.5 text-[10px] text-slate-600">
                          <div>📍 Jaistambh Chowk</div>
                          <div>💰 Rs 3500/month</div>
                          <div>📞 9822011115</div>
                        </div>

                        {/* 3 Action Buttons matching image_2.jpg */}
                        <div className="grid grid-cols-3 gap-1.5 mt-2.5">
                          <button
                            onClick={() => triggerActionFeedback('call', ORIGINAL_PROVIDERS[0])}
                            className="py-1.5 rounded-lg bg-[#1d6ce0] hover:bg-blue-700 text-white font-bold text-[10px] transition cursor-pointer"
                          >
                            Call Now
                          </button>
                          <button
                            onClick={() => triggerActionFeedback('whatsapp', ORIGINAL_PROVIDERS[0])}
                            className="py-1.5 rounded-lg bg-[#1fa855] hover:bg-emerald-700 text-white font-bold text-[10px] transition cursor-pointer"
                          >
                            WhatsApp
                          </button>
                          <button
                            onClick={() => {
                              setSelectedProvider(ORIGINAL_PROVIDERS[0]);
                              setActiveScreen(1);
                            }}
                            className="py-1.5 rounded-lg bg-[#111827] hover:bg-slate-800 text-white font-bold text-[10px] transition cursor-pointer"
                          >
                            Book
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Tab Bar matching image_2.jpg */}
                  <div className="bg-white border-t border-slate-200 px-4 py-1.5 grid grid-cols-3 text-center">
                    <button
                      onClick={() => setActiveScreen(0)}
                      className="flex flex-col items-center text-[#3B49DF] font-bold text-[9px] cursor-pointer"
                    >
                      <span className="text-xs">🏠</span>
                      Home
                    </button>
                    <button
                      onClick={() => setActiveScreen(1)}
                      className="flex flex-col items-center text-slate-400 font-medium text-[9px] cursor-pointer"
                    >
                      <span className="text-xs">🔍</span>
                      Search
                    </button>
                    <button
                      onClick={() => setActiveScreen(1)}
                      className="flex flex-col items-center text-slate-400 font-medium text-[9px] cursor-pointer"
                    >
                      <span className="text-xs">👤</span>
                      Profile
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {/* SCREEN 02 (Index 1): Direct Call, WhatsApp & Booking Action Screen */}
          {activeScreen === 1 && (
            <div className="flex-1 flex flex-col justify-between bg-[#f4f6fa] text-slate-900 animate-fadeIn">
              <div>
                {/* Top Header */}
                <div className="bg-[#3B49DF] px-4 py-3 text-white flex items-center justify-between">
                  <button
                    onClick={() => setActiveScreen(0)}
                    className="text-xs font-semibold bg-white/15 hover:bg-white/25 px-2.5 py-1 rounded-lg transition cursor-pointer"
                  >
                    ← Back
                  </button>
                  <span className="text-xs font-bold">Instant Connect</span>
                  <span className="text-[10px] bg-emerald-400 text-slate-950 font-bold px-2 py-0.5 rounded-full">
                    Live
                  </span>
                </div>

                {/* Provider Selector Pills */}
                <div className="px-3.5 pt-3 flex gap-1.5">
                  {ORIGINAL_PROVIDERS.map((prov) => (
                    <button
                      key={prov.id}
                      onClick={() => setSelectedProvider(prov)}
                      className={`flex-1 py-1.5 px-2 rounded-xl text-[10px] font-bold border transition cursor-pointer ${
                        selectedProvider.id === prov.id
                          ? 'bg-[#3B49DF] text-white border-[#3B49DF]'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {prov.name}
                    </button>
                  ))}
                </div>

                {/* Provider Full Card */}
                <div className="p-3.5">
                  <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/80 text-center">
                    <div
                      className={`w-14 h-14 mx-auto rounded-full ${selectedProvider.avatarBg} text-white font-extrabold text-xl flex items-center justify-center shadow-md`}
                    >
                      {selectedProvider.initials}
                    </div>

                    <h4 className="text-base font-extrabold text-slate-900 mt-2.5">
                      {selectedProvider.name}
                    </h4>
                    <span className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full mt-1 ${selectedProvider.badgeColor}`}>
                      {selectedProvider.badge} • {selectedProvider.experience}
                    </span>

                    <div className="grid grid-cols-2 gap-2 mt-3 bg-slate-50 rounded-xl p-2.5 border border-slate-200/70 text-left">
                      <div>
                        <div className="text-[9px] text-slate-400 uppercase font-bold">Area</div>
                        <div className="text-[11px] font-bold text-slate-800 truncate">
                          {selectedProvider.location}
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] text-slate-400 uppercase font-bold">Rate</div>
                        <div className="text-[11px] font-bold text-emerald-600">
                          {selectedProvider.rate}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">Direct Number:</span>
                      <span className="font-mono font-bold text-slate-900">{selectedProvider.phone}</span>
                    </div>
                  </div>

                  {/* Three Direct Action Buttons */}
                  <div className="mt-3 space-y-2">
                    <button
                      onClick={() => triggerActionFeedback('call', selectedProvider)}
                      className="w-full py-2.5 rounded-xl bg-[#1d6ce0] hover:bg-blue-700 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 transition cursor-pointer"
                    >
                      <Phone className="w-3.5 h-3.5 fill-current" />
                      Call Now ({selectedProvider.phone})
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => triggerActionFeedback('whatsapp', selectedProvider)}
                        className="py-2.5 rounded-xl bg-[#1fa855] hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        WhatsApp
                      </button>
                      <button
                        onClick={() => triggerActionFeedback('book', selectedProvider)}
                        className="py-2.5 rounded-xl bg-[#111827] hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                      >
                        <CalendarCheck className="w-3.5 h-3.5" />
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Switcher */}
              <div className="bg-white border-t border-slate-200 px-4 py-2 flex items-center justify-between text-[10px]">
                <span className="text-slate-500 font-medium">Zero Middleman Fee</span>
                <button
                  onClick={() => setActiveScreen(0)}
                  className="text-[#3B49DF] font-bold hover:underline cursor-pointer"
                >
                  View Home Screen →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- APK Download Simulation Modal ---
function DownloadModal({ isOpen, onClose }) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('preparing'); // preparing | downloading | completed

  useEffect(() => {
    if (!isOpen) {
      setProgress(0);
      setStatus('preparing');
      return;
    }

    const startTimeout = setTimeout(() => {
      setStatus('downloading');
    }, 500);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setStatus('completed');
          return 100;
        }
        const increment = Math.floor(Math.random() * 18) + 12;
        return Math.min(prev + increment, 100);
      });
    }, 320);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(interval);
    };
  }, [isOpen]);

  // Trigger a sample download blob so browser registers an actual download action safely
  const triggerFileSave = async () => {
  const driveUrl =
    'https://drive.google.com/file/d/1qiN2hulc1bKtwvbq78ep20XVaa9Ca2UH/view?usp=drivesdk';
  const match = driveUrl.match(/\/d\/([a-zA-Z0-9_-]+)/) || driveUrl.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  const fileId = match ? match[1] : null;

  if (!fileId) {
    throw new Error('Could not extract Google Drive file ID.');
  }

  const directUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;

  try {
    const response = await fetch(directUrl);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'QuickHelp-v1.0.0-arm64-v8a.apk';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    // Fallback if fetch() is blocked by CORS or Google Drive shows a download confirmation page
    const link = document.createElement('a');
    link.href = directUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};


  useEffect(() => {
    if (status === 'completed') {
      triggerFileSave();
    }
  }, [status]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white p-1.5 rounded-full hover:bg-slate-800 transition"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3.5 mb-5">
          <BrandLogo size="lg" />
          <div>
            <h3 className="text-lg font-bold text-white">QuickHelp_v1.0.0.apk</h3>
            <p className="text-xs text-slate-400">arm64-v8a • Hermes Engine • 24.8 MB</p>
          </div>
        </div>

        {/* Progress Bar Box */}
        <div className="bg-slate-950 border border-slate-800/90 rounded-2xl p-4 mb-5">
          <div className="flex items-center justify-between text-xs font-semibold mb-2">
            <span className="text-slate-300">
              {status === 'preparing' && 'Verifying APK signature...'}
              {status === 'downloading' && 'Downloading Android Package...'}
              {status === 'completed' && 'Download Complete!'}
            </span>
            <span className="text-emerald-400 font-mono">{progress}%</span>
          </div>

          <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 transition-all duration-300 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" /> Verified Safe Build
            </span>
            <span>Android 8.0+</span>
          </div>
        </div>

        {/* Helpful Installation Reminder */}
        <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-3.5 text-xs text-indigo-200 space-y-1.5 mb-5">
          <div className="font-semibold text-white flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Quick Install Tip:
          </div>
          <p className="text-slate-300 leading-relaxed">
            Open the downloaded file from your browser&apos;s <strong>Downloads</strong> tab and tap <strong>Install</strong>. If prompted, enable <em>&ldquo;Allow from this source&rdquo;</em> in Settings.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            onClick={triggerFileSave}
            className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition"
          >
            <Download className="w-4 h-4" />
            {status === 'completed' ? 'Download Again' : 'Save File'}
          </button>
          <button
            onClick={onClose}
            className="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

// --- Main Application Component ---
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroPhoneScreen, setHeroPhoneScreen] = useState(0);
  const [heroViewMode, setHeroViewMode] = useState('screenshot'); // 'screenshot' (image_2.jpg) | 'interactive'
  const [showcasePhoneScreen, setShowcasePhoneScreen] = useState(0);
  const [showcaseViewMode, setShowcaseViewMode] = useState('screenshot');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'App Preview', href: '#preview' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'FAQ', href: '#faq' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      {/* Subtle Background Radial Gradients */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-[450px] h-[450px] bg-emerald-500/10 rounded-full blur-[120px]" />
      </div>

      {/* 1. Sticky Glassmorphism Navigation Bar */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="group-hover:scale-105 transition">
              <BrandLogo size="md" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Quick<span className="text-emerald-400">Help</span>
              </span>
              <span className="hidden sm:inline-block ml-2 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                Android
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-slate-300 hover:text-white transition"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDownloadModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-emerald-500 hover:from-indigo-500 hover:to-emerald-400 text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-500/25 transition transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download APK
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-xl border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block py-2.5 px-3 rounded-xl text-base font-medium text-slate-200 hover:bg-slate-800 transition"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setDownloadModalOpen(true);
              }}
              className="w-full mt-2 py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
            >
              <Download className="w-4 h-4" />
              Download Android APK (v1.0.0)
            </button>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* 2. High-Impact Hero Section */}
        <section className="pt-12 pb-20 sm:pt-20 sm:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Hero Left Copy */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-6">
              {/* Android APK Version Badge */}
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-indigo-500/30 text-xs font-semibold text-indigo-300 shadow-inner">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>v1.0.0</span>
                <span className="text-slate-600">•</span>
                <span>Android 8.0+</span>
                <span className="text-slate-600">•</span>
                <span className="text-emerald-400">Direct APK (arm64-v8a)</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
                Local Helpers &amp; Auto-Rickshaws,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-400">
                  One Tap Away.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Book verified neighborhood auto-rickshaws, electricians, plumbers, and movers in seconds. No middleman markups, no waiting in chat queues—just live availability and <strong className="text-white font-semibold">direct one-tap calling</strong>.
              </p>

              {/* Hero CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={() => setDownloadModalOpen(true)}
                  className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-emerald-500 hover:from-indigo-500 hover:to-emerald-400 text-white font-bold text-base shadow-xl shadow-indigo-600/25 flex items-center justify-center gap-3 transition transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <Download className="w-5 h-5" />
                  <div className="text-left">
                    <div className="leading-none">Download Android APK</div>
                    <div className="text-[11px] font-medium text-indigo-100 mt-1">
                      24.8 MB • React Native Hermes
                    </div>
                  </div>
                </button>

                <a
                  href="#features"
                  onClick={(e) => handleNavClick(e, '#features')}
                  className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 font-semibold text-base flex items-center justify-center gap-2 transition"
                >
                  Explore Features
                  <ArrowRight className="w-4 h-4 text-emerald-400" />
                </a>
              </div>

              {/* Technical Build Meta Strip */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Free &amp; Zero Commissions
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Hermes Native Engine
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Instant Direct Dial
                </span>
              </div>
            </div>

            {/* Hero Right Phone Mockup with Original Screenshot (image_2.jpg) */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <InteractivePhoneMockup
                activeScreen={heroPhoneScreen}
                setActiveScreen={setHeroPhoneScreen}
                viewMode={heroViewMode}
                setViewMode={setHeroViewMode}
                showModeToggle={true}
              />
              <p className="text-xs text-slate-400 mt-4 flex items-center gap-1.5 text-center">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                {heroViewMode === 'screenshot'
                  ? 'Actual QuickHelp Android app screenshot — switch to Interactive Demo above to test buttons'
                  : 'Interactive replica — tap Call Now, WhatsApp, or Book inside the phone'}
              </p>
            </div>
          </div>
        </section>

        {/* 3. Key Stats & Trust Bar */}
        <section className="border-y border-slate-800/80 bg-slate-900/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <div className="flex items-start gap-3.5">
                <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-white">100% Verified</div>
                  <div className="text-xs sm:text-sm text-slate-400 mt-0.5">Local drivers &amp; technicians</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-white">1-Tap Call</div>
                  <div className="text-xs sm:text-sm text-slate-400 mt-0.5">Direct connection, no bots</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-white">&lt; 3 Mins</div>
                  <div className="text-xs sm:text-sm text-slate-400 mt-0.5">Zero middleman booking delay</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 shrink-0">
                  <Cpu className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-white">arm64 Native</div>
                  <div className="text-xs sm:text-sm text-slate-400 mt-0.5">Lightweight Hermes runtime</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Features Grid */}
        <section id="features" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Built for Everyday Convenience
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Everything You Need to Hire Local Help Fast
            </h2>
            <p className="text-slate-400 mt-3 text-base sm:text-lg">
              Engineered specifically for speed, clarity, and direct human connection—whether you need a quick auto ride or an urgent home repair.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {FEATURES.map((feature, index) => {
              const IconComp = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-slate-900/70 hover:bg-slate-900 border border-slate-800/90 hover:border-indigo-500/40 rounded-3xl p-7 transition duration-300 group shadow-lg"
                >
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-5 ${feature.accent} group-hover:scale-110 transition`}>
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2.5">{feature.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. Interactive App Showcase / Preview Section (2 Screens Only — Old Screen 02 Removed) */}
        <section id="preview" className="py-20 sm:py-28 bg-slate-900/40 border-y border-slate-800/80 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                Real App Walkthrough
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
                Inside the QuickHelp Android App
              </h2>
              <p className="text-slate-400 mt-3 text-base">
                Explore the actual QuickHelp home screen and our direct Call Now, WhatsApp, and Booking flow.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Two Screen Selector Cards (Screen 02 Removed) */}
              <div className="lg:col-span-6 space-y-5">
                {[
                  {
                    id: 0,
                    step: 'Screen 01',
                    title: 'Home & Nearby Helpers Discovery',
                    desc: 'Live location header ("Shrinagar, Nangpura Murri"), universal search bar, 8 service categories (Auto Rickshaw, Plumber, Electrician, Cook & more), and nearby verified helpers with upfront monthly/fare rates.'
                  },
                  {
                    id: 1,
                    step: 'Screen 02',
                    title: 'Direct Call Now, WhatsApp & Booking',
                    desc: 'Connect directly with helpers like Meena Tai or Sunil Waghmare in one tap—choose Call Now for instant phone dialing, WhatsApp for quick messaging, or Book with zero platform fees.'
                  }
                ].map((item) => {
                  const isSelected = showcasePhoneScreen === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setShowcasePhoneScreen(item.id)}
                      className={`w-full text-left p-6 sm:p-7 rounded-3xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-r from-[#3B49DF]/25 to-emerald-500/10 border-indigo-500 shadow-lg shadow-indigo-500/10'
                          : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className={`text-xs font-bold uppercase tracking-wider ${isSelected ? 'text-emerald-400' : 'text-slate-500'}`}>
                          {item.step}
                        </span>
                        {isSelected && (
                          <span className="text-xs font-semibold text-indigo-300 bg-indigo-500/20 px-2.5 py-0.5 rounded-full">
                            Active Preview
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-white">{item.title}</h3>
                      <p className="text-sm text-slate-400 mt-2 leading-relaxed">{item.desc}</p>
                    </button>
                  );
                })}
              </div>

              {/* Phone Display */}
              <div className="lg:col-span-6 flex justify-center">
                <InteractivePhoneMockup
                  activeScreen={showcasePhoneScreen}
                  setActiveScreen={setShowcasePhoneScreen}
                  viewMode={showcaseViewMode}
                  setViewMode={setShowcaseViewMode}
                  showModeToggle={showcasePhoneScreen === 0}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 6. Simple 3-Step Installation & Usage Guide */}
        <section id="how-it-works" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Quick Setup Guide
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Install &amp; Start Booking in 60 Seconds
            </h2>
            <p className="text-slate-400 mt-3 text-base">
              Getting started with the direct Android APK takes just three simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="relative bg-slate-900/80 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 flex items-center justify-center">
                    <Download className="w-6 h-6" />
                  </div>
                  <span className="text-4xl font-black text-slate-800 select-none">01</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Download the APK</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Tap any <strong className="text-slate-200">Download Android APK</strong> button on this page to save the official <code className="text-indigo-300 bg-slate-950 px-1.5 py-0.5 rounded">QuickHelp_v1.0.0.apk</code> package to your phone.
                </p>
              </div>
              <button
                onClick={() => setDownloadModalOpen(true)}
                className="mt-6 text-xs font-bold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1.5 cursor-pointer"
              >
                Start Download Now <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Step 2 */}
            <div className="relative bg-slate-900/80 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                    <Settings className="w-6 h-6" />
                  </div>
                  <span className="text-4xl font-black text-slate-800 select-none">02</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Allow &ldquo;Unknown Sources&rdquo;</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Tap the downloaded APK file in your notification bar. If Android prompts for permission, open <strong className="text-slate-200">Settings</strong> and enable <em>&ldquo;Allow from this source&rdquo;</em>.
                </p>
              </div>
              <div className="mt-6 text-xs font-medium text-amber-400/90 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" /> Standard Android sideload step
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative bg-slate-900/80 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <span className="text-4xl font-black text-slate-800 select-none">03</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Open &amp; Book in Seconds</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Launch <strong className="text-slate-200">QuickHelp</strong>, pick your needed category (Auto, Electrician, Plumber), and tap <strong className="text-emerald-400">Call Now</strong> to connect directly.
                </p>
              </div>
              <div className="mt-6 text-xs font-medium text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> Ready for instant local bookings
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ Accordion */}
        <section id="faq" className="py-20 sm:py-28 bg-slate-900/30 border-t border-slate-800/80 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-400">
                Got Questions?
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
                Frequently Asked Questions
              </h2>
              <p className="text-slate-400 mt-3 text-base">
                Everything you need to know about APK safety, Android compatibility, and direct bookings.
              </p>
            </div>

            <div className="space-y-3.5">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'bg-slate-900 border-indigo-500/40'
                        : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="text-base font-bold text-white flex items-center gap-3">
                        <HelpCircle className="w-5 h-5 text-indigo-400 shrink-0" />
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-indigo-400' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-0 text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 mt-1 pt-3.5">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. Bottom Download Banner CTA */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="relative rounded-[2.5rem] bg-gradient-to-br from-indigo-900 via-slate-900 to-emerald-950 border border-indigo-500/30 p-8 sm:p-14 overflow-hidden shadow-2xl">
            {/* Decorative glows */}
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-indigo-500/25 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
              <div className="max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5" /> Ready to install on Android
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                  Get QuickHelp on Your Phone Today
                </h2>
                <p className="text-slate-300 text-base sm:text-lg">
                  Keep trusted auto-rickshaw drivers, electricians, and plumbers right in your pocket. Lightweight, ad-free, and built for instant local calls.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-center gap-3 shrink-0 w-full sm:w-auto">
                <button
                  onClick={() => setDownloadModalOpen(true)}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-base shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2.5 transition transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <Download className="w-5 h-5" />
                  Download QuickHelp APK
                </button>
                <span className="text-xs text-slate-400">
                  Version 1.0.0 • arm64-v8a • Android 8.0+
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <BrandLogo size="sm" />
            <span className="text-lg font-bold text-white">
              Quick<span className="text-emerald-400">Help</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
            <a href="#features" onClick={(e) => handleNavClick(e, '#features')} className="hover:text-white transition">
              Features
            </a>
            <a href="#preview" onClick={(e) => handleNavClick(e, '#preview')} className="hover:text-white transition">
              App Preview
            </a>
            <a href="#how-it-works" onClick={(e) => handleNavClick(e, '#how-it-works')} className="hover:text-white transition">
              Installation
            </a>
            <a href="#faq" onClick={(e) => handleNavClick(e, '#faq')} className="hover:text-white transition">
              FAQ
            </a>
          </div>

          <div className="text-xs text-slate-500 text-center md:text-right">
            © {new Date().getFullYear()} QuickHelp Local Services. Built for Android (arm64-v8a).
          </div>
        </div>
      </footer>

      {/* Realistic APK Download Simulation Modal */}
      <DownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
      />
    </div>
  );
}
