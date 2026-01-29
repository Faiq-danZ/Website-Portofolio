import React from "react";

const Logo = () => {
  return (
    <div className="flex items-center gap-3 cursor-pointer group">
      {/* Circuit Board SVG Icon */}
      <div className="relative">
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-all duration-300 group-hover:drop-shadow-[0_0_15px_rgba(34,211,238,1)]"
        >
          {/* Background subtle glow */}
          <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* "A" Letter - Circuit Trace Style */}
          {/* Left diagonal of A */}
          <path
            d="M8 32 L14 8"
            stroke="#22d3ee"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-300 group-hover:stroke-[#67e8f9]"
            filter="url(#glow)"
          />
          {/* Right diagonal of A (45-degree angles) */}
          <path
            d="M14 8 L20 20 L20 32"
            stroke="#22d3ee"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-300 group-hover:stroke-[#67e8f9]"
            filter="url(#glow)"
          />
          {/* Horizontal bar of A */}
          <path
            d="M10 22 L18 22"
            stroke="#e2e8f0"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="transition-all duration-300 group-hover:stroke-white"
          />

          {/* "F" Letter - Circuit Trace Style */}
          {/* Vertical stem of F */}
          <path
            d="M24 32 L24 8"
            stroke="#22d3ee"
            strokeWidth="3"
            strokeLinecap="round"
            className="transition-all duration-300 group-hover:stroke-[#67e8f9]"
            filter="url(#glow)"
          />
          {/* Top horizontal of F */}
          <path
            d="M24 8 L34 8"
            stroke="#e2e8f0"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="transition-all duration-300 group-hover:stroke-white"
          />
          {/* Middle horizontal of F (45-degree connection) */}
          <path
            d="M24 18 L28 18 L32 22"
            stroke="#22d3ee"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300 group-hover:stroke-[#67e8f9]"
            filter="url(#glow)"
          />

          {/* Circuit Nodes (Soldering Points) */}
          {/* A letter nodes */}
          <circle
            cx="8"
            cy="32"
            r="2.5"
            fill="#22d3ee"
            className="transition-all duration-300 group-hover:fill-[#67e8f9]"
          />
          <circle
            cx="14"
            cy="8"
            r="2.5"
            fill="#22d3ee"
            className="transition-all duration-300 group-hover:fill-[#67e8f9]"
          />
          <circle
            cx="20"
            cy="32"
            r="2.5"
            fill="#22d3ee"
            className="transition-all duration-300 group-hover:fill-[#67e8f9]"
          />

          {/* F letter nodes */}
          <circle
            cx="24"
            cy="32"
            r="2.5"
            fill="#22d3ee"
            className="transition-all duration-300 group-hover:fill-[#67e8f9]"
          />
          <circle
            cx="34"
            cy="8"
            r="2.5"
            fill="#e2e8f0"
            className="transition-all duration-300 group-hover:fill-white"
          />
          <circle
            cx="32"
            cy="22"
            r="2.5"
            fill="#22d3ee"
            className="transition-all duration-300 group-hover:fill-[#67e8f9]"
          />
        </svg>
      </div>

      {/* Typography Section */}
      <div className="flex flex-col justify-center leading-none">
        {/* Main Name */}
        <span className="text-sm font-bold uppercase tracking-wide text-white transition-colors duration-300 group-hover:text-cyan-400">
          Ahmad Faiq Zidane
        </span>
        {/* Subtitle */}
        <span className="text-[10px] uppercase tracking-[0.3em] text-cyan-400 mt-0.5">
          Portfolio
        </span>
      </div>
    </div>
  );
};

export default Logo;
