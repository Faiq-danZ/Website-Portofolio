import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-20 px-4 md:px-6 lg:px-8 relative overflow-hidden flex items-center justify-center"
    >
      {/* ========== NEURAL CORE BACKGROUND SYSTEM ========== */}

      {/* CSS Keyframes for Animations */}
      <style>{`
        @keyframes neuralPulse {
          0%, 100% { transform: scale(1); opacity: 0.15; }
          50% { transform: scale(1.02); opacity: 0.2; }
        }
        @keyframes dataFlow {
          0% { stroke-dashoffset: 100; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 0; }
        }
        @keyframes arcFlash {
          0%, 100% { opacity: 0; }
          50% { opacity: 0.8; }
        }
        @keyframes nodeGlow {
          0%, 100% { filter: drop-shadow(0 0 2px rgba(34, 211, 238, 0.3)); }
          50% { filter: drop-shadow(0 0 8px rgba(34, 211, 238, 0.8)); }
        }
        .neural-brain { animation: neuralPulse 4s ease-in-out infinite; }
        .data-arc { 
          stroke-dasharray: 8 20;
          animation: dataFlow 2s linear infinite;
        }
        .arc-flash {
          animation: arcFlash 0.3s ease-out;
        }
        .glow-node {
          animation: nodeGlow 2s ease-in-out infinite;
        }
      `}</style>

      {/* ===== LAYER 1: CENTRAL AI BRAIN (Neural Network Style) ===== */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 70%)",
        }}
      >
        <motion.svg
          viewBox="0 0 800 600"
          className="w-full max-w-4xl h-auto neural-brain"
          style={{ opacity: 0.15 }}
        >
          <defs>
            {/* Neural Glow Filter */}
            <filter
              id="neuralGlow"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Brain Outline - Neural Network Shape */}
          <g
            stroke="#22d3ee"
            strokeWidth="1"
            fill="none"
            filter="url(#neuralGlow)"
          >
            {/* Left Hemisphere */}
            <path
              d="M400 150 Q320 160 280 200 Q240 250 230 300 Q220 350 240 400 Q260 450 300 480 Q350 510 400 500"
              strokeOpacity="0.4"
            />
            <path
              d="M400 170 Q340 180 310 210 Q280 250 270 300 Q260 350 280 390 Q300 430 340 460 Q380 490 400 480"
              strokeOpacity="0.3"
            />

            {/* Right Hemisphere */}
            <path
              d="M400 150 Q480 160 520 200 Q560 250 570 300 Q580 350 560 400 Q540 450 500 480 Q450 510 400 500"
              strokeOpacity="0.4"
            />
            <path
              d="M400 170 Q460 180 490 210 Q520 250 530 300 Q540 350 520 390 Q500 430 460 460 Q420 490 400 480"
              strokeOpacity="0.3"
            />

            {/* Central Corpus Callosum */}
            <path d="M350 250 Q400 230 450 250" strokeOpacity="0.5" />
            <path d="M340 300 Q400 280 460 300" strokeOpacity="0.5" />
            <path d="M350 350 Q400 330 450 350" strokeOpacity="0.5" />
          </g>

          {/* Neural Nodes (Neurons) */}
          <g fill="#22d3ee" className="glow-node">
            {/* Left hemisphere nodes */}
            <circle cx="280" cy="200" r="4" opacity="0.6" />
            <circle cx="250" cy="260" r="3" opacity="0.5" />
            <circle cx="240" cy="320" r="4" opacity="0.6" />
            <circle cx="260" cy="380" r="3" opacity="0.5" />
            <circle cx="300" cy="430" r="4" opacity="0.6" />
            <circle cx="350" cy="470" r="3" opacity="0.5" />

            {/* Right hemisphere nodes */}
            <circle cx="520" cy="200" r="4" opacity="0.6" />
            <circle cx="550" cy="260" r="3" opacity="0.5" />
            <circle cx="560" cy="320" r="4" opacity="0.6" />
            <circle cx="540" cy="380" r="3" opacity="0.5" />
            <circle cx="500" cy="430" r="4" opacity="0.6" />
            <circle cx="450" cy="470" r="3" opacity="0.5" />

            {/* Central nodes */}
            <circle cx="400" cy="180" r="5" opacity="0.7" />
            <circle cx="400" cy="300" r="6" opacity="0.8" />
            <circle cx="400" cy="420" r="5" opacity="0.7" />
          </g>

          {/* Neural Connections (Synapses) */}
          <g stroke="#06b6d4" strokeWidth="0.5" fill="none" opacity="0.3">
            {/* Cross-hemisphere connections */}
            <line x1="280" y1="200" x2="400" y2="180" />
            <line x1="520" y1="200" x2="400" y2="180" />
            <line x1="240" y1="320" x2="400" y2="300" />
            <line x1="560" y1="320" x2="400" y2="300" />
            <line x1="300" y1="430" x2="400" y2="420" />
            <line x1="500" y1="430" x2="400" y2="420" />

            {/* Vertical connections */}
            <line x1="400" y1="180" x2="400" y2="300" />
            <line x1="400" y1="300" x2="400" y2="420" />

            {/* Lateral connections left */}
            <line x1="280" y1="200" x2="250" y2="260" />
            <line x1="250" y1="260" x2="240" y2="320" />
            <line x1="240" y1="320" x2="260" y2="380" />
            <line x1="260" y1="380" x2="300" y2="430" />

            {/* Lateral connections right */}
            <line x1="520" y1="200" x2="550" y2="260" />
            <line x1="550" y1="260" x2="560" y2="320" />
            <line x1="560" y1="320" x2="540" y2="380" />
            <line x1="540" y1="380" x2="500" y2="430" />
          </g>
        </motion.svg>
      </div>

      {/* ===== LAYER 2: PCB TRACES & ELECTRONIC COMPONENTS ===== */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          maskImage:
            "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 20%, black 50%, black 80%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 20%, black 50%, black 80%, transparent 100%)",
        }}
      >
        <svg
          viewBox="0 0 1200 800"
          className="w-full h-full"
          style={{ opacity: 0.1 }}
        >
          {/* PCB Traces extending outward */}
          <g stroke="#22d3ee" strokeWidth="1" fill="none">
            {/* Top-left traces */}
            <path d="M600 300 L500 250 L400 250 L350 200 L200 200 L150 150 L50 150" />
            <path d="M600 320 L480 280 L380 280 L320 230 L180 230 L100 180 L0 180" />

            {/* Top-right traces */}
            <path d="M600 300 L700 250 L800 250 L850 200 L1000 200 L1050 150 L1150 150" />
            <path d="M600 320 L720 280 L820 280 L880 230 L1020 230 L1100 180 L1200 180" />

            {/* Bottom-left traces */}
            <path d="M600 500 L500 550 L400 550 L350 600 L200 600 L150 650 L50 650" />
            <path d="M600 480 L480 520 L380 520 L320 570 L180 570 L100 620 L0 620" />

            {/* Bottom-right traces */}
            <path d="M600 500 L700 550 L800 550 L850 600 L1000 600 L1050 650 L1150 650" />
            <path d="M600 480 L720 520 L820 520 L880 570 L1020 570 L1100 620 L1200 620" />

            {/* Side traces */}
            <path d="M600 400 L450 400 L400 350 L250 350 L200 400 L50 400" />
            <path d="M600 400 L750 400 L800 350 L950 350 L1000 400 L1150 400" />
          </g>

          {/* Electronic Components */}
          <g stroke="#06b6d4" strokeWidth="1" fill="none" opacity="0.6">
            {/* Resistors (zigzag) */}
            <path d="M300 200 L305 195 L315 205 L325 195 L335 205 L345 195 L350 200" />
            <path d="M900 200 L905 195 L915 205 L925 195 L935 205 L945 195 L950 200" />
            <path d="M250 400 L255 395 L265 405 L275 395 L285 405 L295 395 L300 400" />
            <path d="M900 400 L905 395 L915 405 L925 395 L935 405 L945 395 L950 400" />

            {/* Capacitors */}
            <g>
              <line x1="180" y1="225" x2="180" y2="235" strokeWidth="2" />
              <line x1="185" y1="225" x2="185" y2="235" strokeWidth="2" />
            </g>
            <g>
              <line x1="1020" y1="225" x2="1020" y2="235" strokeWidth="2" />
              <line x1="1025" y1="225" x2="1025" y2="235" strokeWidth="2" />
            </g>
            <g>
              <line x1="180" y1="575" x2="180" y2="565" strokeWidth="2" />
              <line x1="185" y1="575" x2="185" y2="565" strokeWidth="2" />
            </g>
            <g>
              <line x1="1020" y1="575" x2="1020" y2="565" strokeWidth="2" />
              <line x1="1025" y1="575" x2="1025" y2="565" strokeWidth="2" />
            </g>

            {/* Microchips (rectangles with pins) */}
            <g transform="translate(100, 140)">
              <rect x="0" y="0" width="30" height="20" rx="2" />
              <line x1="5" y1="0" x2="5" y2="-5" />
              <line x1="15" y1="0" x2="15" y2="-5" />
              <line x1="25" y1="0" x2="25" y2="-5" />
              <line x1="5" y1="20" x2="5" y2="25" />
              <line x1="15" y1="20" x2="15" y2="25" />
              <line x1="25" y1="20" x2="25" y2="25" />
            </g>
            <g transform="translate(1070, 140)">
              <rect x="0" y="0" width="30" height="20" rx="2" />
              <line x1="5" y1="0" x2="5" y2="-5" />
              <line x1="15" y1="0" x2="15" y2="-5" />
              <line x1="25" y1="0" x2="25" y2="-5" />
              <line x1="5" y1="20" x2="5" y2="25" />
              <line x1="15" y1="20" x2="15" y2="25" />
              <line x1="25" y1="20" x2="25" y2="25" />
            </g>
            <g transform="translate(100, 640)">
              <rect x="0" y="0" width="30" height="20" rx="2" />
              <line x1="5" y1="0" x2="5" y2="-5" />
              <line x1="15" y1="0" x2="15" y2="-5" />
              <line x1="25" y1="0" x2="25" y2="-5" />
              <line x1="5" y1="20" x2="5" y2="25" />
              <line x1="15" y1="20" x2="15" y2="25" />
              <line x1="25" y1="20" x2="25" y2="25" />
            </g>
            <g transform="translate(1070, 640)">
              <rect x="0" y="0" width="30" height="20" rx="2" />
              <line x1="5" y1="0" x2="5" y2="-5" />
              <line x1="15" y1="0" x2="15" y2="-5" />
              <line x1="25" y1="0" x2="25" y2="-5" />
              <line x1="5" y1="20" x2="5" y2="25" />
              <line x1="15" y1="20" x2="15" y2="25" />
              <line x1="25" y1="20" x2="25" y2="25" />
            </g>

            {/* Connection nodes on traces */}
            <circle cx="500" cy="250" r="3" fill="#22d3ee" />
            <circle cx="400" cy="250" r="3" fill="#22d3ee" />
            <circle cx="700" cy="250" r="3" fill="#22d3ee" />
            <circle cx="800" cy="250" r="3" fill="#22d3ee" />
            <circle cx="500" cy="550" r="3" fill="#22d3ee" />
            <circle cx="400" cy="550" r="3" fill="#22d3ee" />
            <circle cx="700" cy="550" r="3" fill="#22d3ee" />
            <circle cx="800" cy="550" r="3" fill="#22d3ee" />
          </g>
        </svg>
      </div>

      {/* ===== LAYER 3: DATA ARCS (Electric Pulses) ===== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg viewBox="0 0 1200 800" className="w-full h-full">
          {/* Animated data flow lines - Top Left */}
          <path
            d="M600 300 L500 250 L400 250 L350 200 L200 200 L150 150 L50 150"
            stroke="#22d3ee"
            strokeWidth="2"
            fill="none"
            className="data-arc"
            style={{ animationDelay: "0s", animationDuration: "3s" }}
          />

          {/* Animated data flow lines - Top Right */}
          <path
            d="M600 300 L700 250 L800 250 L850 200 L1000 200 L1050 150 L1150 150"
            stroke="#22d3ee"
            strokeWidth="2"
            fill="none"
            className="data-arc"
            style={{ animationDelay: "0.5s", animationDuration: "3s" }}
          />

          {/* Animated data flow lines - Bottom Left */}
          <path
            d="M600 500 L500 550 L400 550 L350 600 L200 600 L150 650 L50 650"
            stroke="#06b6d4"
            strokeWidth="2"
            fill="none"
            className="data-arc"
            style={{ animationDelay: "1s", animationDuration: "3s" }}
          />

          {/* Animated data flow lines - Bottom Right */}
          <path
            d="M600 500 L700 550 L800 550 L850 600 L1000 600 L1050 650 L1150 650"
            stroke="#06b6d4"
            strokeWidth="2"
            fill="none"
            className="data-arc"
            style={{ animationDelay: "1.5s", animationDuration: "3s" }}
          />

          {/* Yellow accent arcs (energy bursts) */}
          <path
            d="M600 400 L450 400 L400 350 L250 350 L200 400 L50 400"
            stroke="#fde047"
            strokeWidth="1.5"
            fill="none"
            className="data-arc"
            style={{ animationDelay: "2s", animationDuration: "2.5s" }}
          />
          <path
            d="M600 400 L750 400 L800 350 L950 350 L1000 400 L1150 400"
            stroke="#fde047"
            strokeWidth="1.5"
            fill="none"
            className="data-arc"
            style={{ animationDelay: "2.5s", animationDuration: "2.5s" }}
          />
        </svg>
      </div>

      {/* ===== LAYER 4: FLOATING SPARK PARTICLES ===== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: `${10 + (i % 6) * 15}%`,
              top: `${15 + Math.floor(i / 6) * 70}%`,
              background: i % 3 === 0 ? "#fde047" : "#22d3ee",
              boxShadow:
                i % 3 === 0
                  ? "0 0 10px 3px rgba(253, 224, 71, 0.5)"
                  : "0 0 10px 3px rgba(34, 211, 238, 0.5)",
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: 1.5 + Math.random(),
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* ===== VIGNETTE OVERLAY ===== */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, transparent 30%, rgba(2, 6, 23, 0.8) 100%)",
        }}
      />

      {/* Main Glassmorphism Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative z-10 w-full max-w-4xl"
      >
        {/* Outer glow */}
        <div className="absolute -inset-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/10 rounded-3xl blur-2xl opacity-60"></div>

        {/* Card Container */}
        <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 lg:p-10 overflow-hidden group hover:border-cyan-500/30 transition-all duration-500">
          {/* Animated scan line */}
          <motion.div
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
          />

          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-cyan-500/40 rounded-tl-2xl"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-cyan-500/40 rounded-br-2xl"></div>

          {/* Grid Layout */}
          <div className="grid md:grid-cols-5 gap-8 md:gap-10 items-center">
            {/* Left Column - Avatar */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="md:col-span-2 flex justify-center"
            >
              <div className="relative group/avatar">
                {/* Glow behind image */}
                <div className="absolute -inset-3 bg-gradient-to-br from-cyan-500/40 to-blue-500/30 rounded-2xl blur-xl opacity-60 group-hover/avatar:opacity-80 transition-opacity duration-300"></div>

                {/* Image container */}
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  <img
                    src="/profile.png"
                    alt="Operator Profile"
                    className="relative w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 object-cover rounded-xl border-2 border-cyan-500/50 shadow-lg shadow-cyan-500/20"
                  />

                  {/* Status indicator */}
                  <div className="absolute -bottom-2 -right-2 flex items-center gap-1.5 px-2.5 py-1 bg-slate-900/90 backdrop-blur-sm border border-cyan-500/50 rounded-full">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                    <span className="text-xs font-mono text-cyan-300">
                      ACTIVE
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Column - Data */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="md:col-span-3 space-y-5"
            >
              {/* Label */}
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></div>
                <span className="text-cyan-400 text-xs font-mono tracking-widest uppercase">
                  Operator Bio
                </span>
              </div>

              {/* Headline */}
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">
                Menjembatani{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Hardware & Kecerdasan Buatan
                </span>
              </h2>

              {/* Body Text */}
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                Hallo, nama saya{" "}
                <span className="text-cyan-300 font-medium">
                  Ahmad Faiq Zidane
                </span>
                . Saya adalah mahasiswa Mekatronika dan Kecerdasan Buatan di{" "}
                <span className="text-cyan-300 font-medium">
                  Universitas Pendidikan Indonesia (UPI) Kampus Purwakarta
                </span>
                . Saya memiliki ketertarikan mendalam di bidang Robotik dan AI
                Research, dengan fokus menciptakan sistem otonom cerdas yang
                menggabungkan mekanik presisi dengan algoritma mutakhir untuk
                memecahkan masalah dunia nyata.
              </p>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-cyan-500/30 via-cyan-500/50 to-transparent"></div>

              {/* Affiliations */}
              <div className="space-y-3 pt-1">
                <span className="text-slate-500 text-xs font-mono tracking-wide">
                  Afiliasi Akademik:
                </span>

                <div className="flex items-center gap-8">
                  <motion.a
                    href="https://upi.edu"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.08 }}
                    className="hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.5)] transition-all duration-300"
                  >
                    <img
                      src="/LogoUPI.png"
                      alt="UPI Logo"
                      className="h-14 md:h-16 w-auto object-contain"
                    />
                  </motion.a>

                  <motion.a
                    href="https://www.himatronikaai.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.08 }}
                    className="hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.7)] transition-all duration-300"
                  >
                    <img
                      src="/logoMKB.png"
                      alt="Himatronika AI Logo"
                      className="h-24 md:h-28 w-auto object-contain brightness-125 contrast-110 saturate-150 drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]"
                    />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom accent line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            viewport={{ once: true }}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default About;
