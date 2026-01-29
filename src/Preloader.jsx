import React, { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ============ AF LOGO COMPONENT ============
const AFLogo = ({ isReady }) => (
  <motion.svg
    viewBox="0 0 120 120"
    className="w-32 h-32 md:w-40 md:h-40"
    animate={isReady ? { scale: [1, 1.05, 1] } : { scale: 1 }}
    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
  >
    <defs>
      <filter id="logoGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#22d3ee" />
        <stop offset="100%" stopColor="#3b82f6" />
      </linearGradient>
    </defs>

    {/* Outer ring */}
    <motion.circle
      cx="60"
      cy="60"
      r="55"
      stroke="url(#logoGradient)"
      strokeWidth="2"
      fill="none"
      filter="url(#logoGlow)"
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      style={{ transformOrigin: "60px 60px" }}
    />

    {/* Inner ring */}
    <motion.circle
      cx="60"
      cy="60"
      r="45"
      stroke="#22d3ee"
      strokeWidth="1"
      fill="none"
      opacity="0.4"
      strokeDasharray="8 4"
      animate={{ rotate: -360 }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      style={{ transformOrigin: "60px 60px" }}
    />

    {/* Central chip background */}
    <rect
      x="30"
      y="30"
      width="60"
      height="60"
      rx="8"
      fill="rgba(6, 182, 212, 0.1)"
      stroke="#22d3ee"
      strokeWidth="1.5"
    />

    {/* AF Monogram */}
    <g filter="url(#logoGlow)">
      {/* Letter A */}
      <path
        d="M42 82 L52 50 L60 50 L60 58 L55 58 L50 74 L58 74 L58 82 L42 82 Z"
        fill="none"
        stroke="#22d3ee"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M48 68 L56 68" stroke="#22d3ee" strokeWidth="2" />

      {/* Letter F */}
      <path
        d="M64 82 L64 50 L78 50 L78 56 L70 56 L70 64 L76 64 L76 70 L70 70 L70 82 L64 82 Z"
        fill="none"
        stroke="#22d3ee"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </g>

    {/* Circuit connection points */}
    <circle cx="30" cy="45" r="2" fill="#22d3ee" />
    <circle cx="30" cy="60" r="2" fill="#22d3ee" />
    <circle cx="30" cy="75" r="2" fill="#22d3ee" />
    <circle cx="90" cy="45" r="2" fill="#22d3ee" />
    <circle cx="90" cy="60" r="2" fill="#22d3ee" />
    <circle cx="90" cy="75" r="2" fill="#22d3ee" />
    <circle cx="45" cy="30" r="2" fill="#22d3ee" />
    <circle cx="60" cy="30" r="2" fill="#22d3ee" />
    <circle cx="75" cy="30" r="2" fill="#22d3ee" />
    <circle cx="45" cy="90" r="2" fill="#22d3ee" />
    <circle cx="60" cy="90" r="2" fill="#22d3ee" />
    <circle cx="75" cy="90" r="2" fill="#22d3ee" />

    {/* Connection lines */}
    <line
      x1="20"
      y1="45"
      x2="28"
      y2="45"
      stroke="#22d3ee"
      strokeWidth="1"
      opacity="0.5"
    />
    <line
      x1="20"
      y1="60"
      x2="28"
      y2="60"
      stroke="#22d3ee"
      strokeWidth="1"
      opacity="0.5"
    />
    <line
      x1="20"
      y1="75"
      x2="28"
      y2="75"
      stroke="#22d3ee"
      strokeWidth="1"
      opacity="0.5"
    />
    <line
      x1="92"
      y1="45"
      x2="100"
      y2="45"
      stroke="#22d3ee"
      strokeWidth="1"
      opacity="0.5"
    />
    <line
      x1="92"
      y1="60"
      x2="100"
      y2="60"
      stroke="#22d3ee"
      strokeWidth="1"
      opacity="0.5"
    />
    <line
      x1="92"
      y1="75"
      x2="100"
      y2="75"
      stroke="#22d3ee"
      strokeWidth="1"
      opacity="0.5"
    />
  </motion.svg>
);

// ============ TERMINAL LOG DATA ============
const bootLogs = [
  {
    text: "> Memuat Modul Inti...",
    status: "[OK]",
    statusColor: "text-green-400",
  },
  {
    text: "> Kalibrasi Sensor Visual...",
    status: "[OK]",
    statusColor: "text-green-400",
  },
  {
    text: "> Menghubungkan Neural Network...",
    status: "[OK]",
    statusColor: "text-green-400",
  },
  {
    text: "> Sinkronisasi Database Portfolio...",
    status: "[OK]",
    statusColor: "text-green-400",
  },
  {
    text: "> Memverifikasi Identitas Pengguna...",
    status: "",
    statusColor: "",
  },
  { text: "> AKSES DITERIMA.", status: "", statusColor: "text-cyan-300" },
];

// ============ TYPEWRITER LINE COMPONENT ============
const TypewriterLine = ({ log, onComplete, showStatus }) => {
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= log.text.length) {
        setDisplayText(log.text.substring(0, index));
        index++;
      } else {
        clearInterval(interval);
        setIsTyping(false);
        setTimeout(() => {
          onComplete?.();
        }, 200);
      }
    }, 30); // Typing speed

    return () => clearInterval(interval);
  }, [log.text, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center gap-2 font-mono text-sm md:text-base"
    >
      <span className="text-cyan-400">{displayText}</span>
      {isTyping && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="text-cyan-400"
        >
          █
        </motion.span>
      )}
      {showStatus && log.status && (
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`font-bold ml-2 ${log.statusColor}`}
        >
          {log.status}
        </motion.span>
      )}
    </motion.div>
  );
};

// ============ MAIN PRELOADER COMPONENT ============
const Preloader = ({ onLoadingComplete }) => {
  // State Machine: 'booting' | 'ready' | 'entering'
  const [bootState, setBootState] = useState("booting");
  const [currentLogIndex, setCurrentLogIndex] = useState(0);
  const [completedLogs, setCompletedLogs] = useState([]);

  const handleLogComplete = useCallback(() => {
    setCompletedLogs((prev) => [...prev, currentLogIndex]);

    if (currentLogIndex < bootLogs.length - 1) {
      setTimeout(() => {
        setCurrentLogIndex((prev) => prev + 1);
      }, 400); // Delay between lines
    } else {
      // All logs complete - transition to ready state
      setTimeout(() => {
        setBootState("ready");
      }, 800);
    }
  }, [currentLogIndex]);

  const handleEnterClick = () => {
    setBootState("entering");
    // Trigger exit after animation
    setTimeout(() => {
      onLoadingComplete();
    }, 1200);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center overflow-hidden"
      >
        {/* ========== BACKGROUND EFFECTS ========== */}

        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 1200 800">
            <defs>
              <pattern
                id="bootGrid"
                width="50"
                height="50"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 50 0 L 0 0 0 50"
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="1200" height="800" fill="url(#bootGrid)" />
          </svg>
        </div>

        {/* Central Glow */}
        <motion.div
          animate={{
            scale: bootState === "ready" ? [1, 1.3, 1] : 1,
            opacity: bootState === "ready" ? [0.2, 0.4, 0.2] : 0.15,
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500 rounded-full blur-[150px] pointer-events-none"
        />

        {/* Scan Lines */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(6, 182, 212, 0.03) 2px, rgba(6, 182, 212, 0.03) 4px)",
            }}
          />
        </div>

        {/* ========== EXIT ANIMATION OVERLAY ========== */}
        <AnimatePresence>
          {bootState === "entering" && (
            <>
              {/* Top slide */}
              <motion.div
                initial={{ y: 0 }}
                animate={{ y: "-100%" }}
                transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-x-0 top-0 h-1/2 bg-slate-950 z-50"
              />
              {/* Bottom slide */}
              <motion.div
                initial={{ y: 0 }}
                animate={{ y: "100%" }}
                transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-x-0 bottom-0 h-1/2 bg-slate-950 z-50"
              />
              {/* Center flash */}
              <motion.div
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: [0, 1, 0], scaleY: [0, 1, 0] }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent z-50"
              />
            </>
          )}
        </AnimatePresence>

        {/* ========== MAIN CONTENT ========== */}
        <motion.div
          animate={
            bootState === "entering"
              ? { scale: 1.5, opacity: 0 }
              : { scale: 1, opacity: 1 }
          }
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="relative z-10 flex flex-col items-center justify-center gap-8 px-4 max-w-2xl w-full"
        >
          {/* AF Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Logo glow */}
            <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-2xl scale-150" />
            <AFLogo isReady={bootState === "ready"} />
          </motion.div>

          {/* Terminal Window */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full bg-slate-900/80 backdrop-blur-sm border border-cyan-500/30 rounded-lg overflow-hidden"
          >
            {/* Terminal Header */}
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border-b border-cyan-500/20">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="ml-3 text-xs font-mono text-cyan-400/60">
                system_boot.exe
              </span>
            </div>

            {/* Terminal Content */}
            <div className="p-4 md:p-6 space-y-2 min-h-[200px]">
              {/* Completed logs */}
              {completedLogs.map((logIndex) => (
                <div
                  key={logIndex}
                  className="flex items-center gap-2 font-mono text-sm md:text-base"
                >
                  <span className="text-cyan-400">
                    {bootLogs[logIndex].text}
                  </span>
                  {bootLogs[logIndex].status && (
                    <span
                      className={`font-bold ml-2 ${bootLogs[logIndex].statusColor}`}
                    >
                      {bootLogs[logIndex].status}
                    </span>
                  )}
                </div>
              ))}

              {/* Current typing log */}
              {bootState === "booting" && currentLogIndex < bootLogs.length && (
                <TypewriterLine
                  key={currentLogIndex}
                  log={bootLogs[currentLogIndex]}
                  onComplete={handleLogComplete}
                  showStatus={!completedLogs.includes(currentLogIndex)}
                />
              )}

              {/* System Ready Message */}
              <AnimatePresence>
                {bootState === "ready" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="pt-4 mt-4 border-t border-cyan-500/20"
                  >
                    <div className="flex items-center gap-3">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="w-3 h-3 rounded-full bg-green-400 shadow-lg shadow-green-400/50"
                      />
                      <span className="font-mono text-green-400 text-sm md:text-base font-bold tracking-wider">
                        SISTEM SIAP — MENUNGGU INPUT PENGGUNA
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Enter Button - Only shown when ready */}
          <AnimatePresence>
            {bootState === "ready" && (
              <motion.button
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 1.1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                onClick={handleEnterClick}
                className="group relative px-10 py-4 font-mono text-lg md:text-xl font-bold tracking-widest text-cyan-400 bg-transparent border-2 border-cyan-500 rounded-lg overflow-hidden transition-all duration-300 hover:text-slate-950 hover:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-950"
              >
                {/* Button hover fill */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-cyan-300 -z-10"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />

                {/* Button glow */}
                <motion.div
                  animate={{
                    boxShadow: [
                      "0 0 20px rgba(34, 211, 238, 0.3)",
                      "0 0 40px rgba(34, 211, 238, 0.6)",
                      "0 0 20px rgba(34, 211, 238, 0.3)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-lg -z-20"
                />

                {/* Button text */}
                <span className="relative flex items-center gap-3">
                  <svg
                    className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                  AKSES PORTFOLIO
                </span>
              </motion.button>
            )}
          </AnimatePresence>

          {/* Loading indicator during boot */}
          <AnimatePresence>
            {bootState === "booting" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-3 font-mono text-xs text-cyan-400/60"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-4 h-4 border-2 border-cyan-500/30 border-t-cyan-400 rounded-full"
                />
                <span>Memproses...</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Bottom decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"
        />

        {/* Corner accents */}
        <div className="absolute top-6 left-6 w-12 h-12 border-t-2 border-l-2 border-cyan-500/30 rounded-tl-lg" />
        <div className="absolute top-6 right-6 w-12 h-12 border-t-2 border-r-2 border-cyan-500/30 rounded-tr-lg" />
        <div className="absolute bottom-6 left-6 w-12 h-12 border-b-2 border-l-2 border-cyan-500/30 rounded-bl-lg" />
        <div className="absolute bottom-6 right-6 w-12 h-12 border-b-2 border-r-2 border-cyan-500/30 rounded-br-lg" />

        {/* Version tag */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1 }}
          className="absolute bottom-4 right-4 font-mono text-xs text-cyan-500/50"
        >
          v2.0.26 // BOOT SEQUENCE
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Preloader;
