import React from 'react';

interface PastelRibbonBannerProps {
  onClick: () => void;
  isDarkMode?: boolean;
  label?: string;
}

export const PastelRibbonBanner: React.FC<PastelRibbonBannerProps> = ({
  onClick,
  isDarkMode = false,
  label = 'Vào menu quán ăn',
}) => {
  return (
    <button
      onClick={onClick}
      className="relative w-full max-w-[360px] sm:max-w-[400px] h-[90px] sm:h-[98px] group focus:outline-none transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer select-none"
      aria-label={label}
    >
      <svg
        viewBox="0 0 440 110"
        className="w-full h-full drop-shadow-md group-hover:drop-shadow-lg transition-all duration-300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Banner Base Gradient */}
          <linearGradient id="bannerBgLight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f7d8f5" />
            <stop offset="35%" stopColor="#eedbff" />
            <stop offset="70%" stopColor="#dbe8ff" />
            <stop offset="100%" stopColor="#eed8fb" />
          </linearGradient>

          <linearGradient id="bannerBgDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#462269" />
            <stop offset="40%" stopColor="#35205e" />
            <stop offset="80%" stopColor="#252458" />
            <stop offset="100%" stopColor="#452366" />
          </linearGradient>

          {/* Ribbon Purple Gradient */}
          <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#e8d5ff" />
            <stop offset="100%" stopColor="#c5a6ff" />
          </linearGradient>

          {/* Heart Gem Gradient */}
          <radialGradient id="heartGemGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="25%" stopColor="#ffd8f4" />
            <stop offset="60%" stopColor="#d3b2ff" />
            <stop offset="100%" stopColor="#9b7ee8" />
          </radialGradient>

          {/* Moon Gradient */}
          <linearGradient id="moonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fffdec" />
            <stop offset="60%" stopColor="#ffe699" />
            <stop offset="100%" stopColor="#ffd269" />
          </linearGradient>

          {/* Star Gem Gradient */}
          <radialGradient id="starJewelGrad" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#d7efff" />
            <stop offset="100%" stopColor="#a4c6ff" />
          </radialGradient>

          {/* Soft Glow Filter */}
          <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* --- 1. Main Scalloped Cloud Background Body --- */}
        <path
          d="M 40 22 
             C 65 16, 95 18, 125 15 
             C 160 12, 195 14, 220 14 
             C 245 14, 280 12, 315 15 
             C 345 18, 375 16, 400 22
             C 425 28, 432 45, 428 65
             C 424 85, 410 96, 385 96
             C 355 96, 325 98, 295 95
             C 260 92, 220 92, 180 92
             C 145 92, 115 95, 85 96
             C 55 96, 40 92, 28 80
             C 16 68, 18 45, 24 35
             C 28 26, 34 23, 40 22 Z"
          fill={isDarkMode ? "url(#bannerBgDark)" : "url(#bannerBgLight)"}
          stroke={isDarkMode ? "#7f5ca8" : "#c6a8f5"}
          strokeWidth="2.5"
          className="transition-colors duration-300"
        />

        {/* Inner Subtle Cloud Swirls / Nebula Highlights */}
        <path
          d="M 50 35 C 100 25, 170 45, 240 32 C 310 20, 370 38, 410 40"
          stroke={isDarkMode ? "rgba(180, 140, 255, 0.2)" : "rgba(255, 255, 255, 0.7)"}
          strokeWidth="6"
          strokeLinecap="round"
          filter="url(#softGlow)"
        />
        <path
          d="M 40 68 C 110 82, 200 65, 290 76 C 350 82, 390 70, 415 65"
          stroke={isDarkMode ? "rgba(150, 180, 255, 0.15)" : "rgba(255, 255, 255, 0.6)"}
          strokeWidth="4"
          strokeLinecap="round"
          filter="url(#softGlow)"
        />

        {/* --- 2. Top Draped Pearl Garland with Mini Stars --- */}
        <g stroke={isDarkMode ? "#a589cc" : "#bca0e8"} strokeWidth="1" fill="none">
          <path d="M 55 24 Q 135 34 205 22" strokeDasharray="1 4" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 235 22 Q 305 34 385 24" strokeDasharray="1 4" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        
        {/* Tiny stars along top string */}
        <path d="M 85 28 L 87 23 L 92 25 L 88 28 L 89 33 L 85 29 L 81 33 L 82 28 L 78 25 L 83 23 Z" fill="#ffeaa7" stroke="#e0a96d" strokeWidth="0.5" />
        <path d="M 155 27 L 157 23 L 161 24 L 158 27 L 159 31 L 155 28 L 152 31 L 153 27 L 149 24 L 154 23 Z" fill="#ffeaa7" stroke="#e0a96d" strokeWidth="0.5" />
        <path d="M 285 27 L 287 23 L 291 24 L 288 27 L 289 31 L 285 28 L 282 31 L 283 27 L 279 24 L 284 23 Z" fill="#ffeaa7" stroke="#e0a96d" strokeWidth="0.5" />
        <path d="M 355 28 L 357 23 L 362 25 L 358 28 L 359 33 L 355 29 L 351 33 L 352 28 L 348 25 L 353 23 Z" fill="#ffeaa7" stroke="#e0a96d" strokeWidth="0.5" />

        {/* --- 3. Bottom Scallop Edge & Pearl Beads String --- */}
        <g stroke={isDarkMode ? "#a589cc" : "#c6a8f5"} strokeWidth="1" fill="none">
          <path d="M 45 88 Q 130 98 220 94 Q 310 98 395 88" strokeDasharray="1 4" strokeWidth="3" strokeLinecap="round" />
        </g>
        
        {/* Bottom tiny flowers & star charms */}
        {/* Flower Left */}
        <g transform="translate(52, 85) scale(0.7)">
          <circle cx="0" cy="-6" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="6" cy="-2" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="4" cy="5" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="-4" cy="5" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="-6" cy="-2" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="2.5" fill="#ffd166" />
        </g>

        {/* Flower Mid-Left */}
        <g transform="translate(170, 93) scale(0.65)">
          <circle cx="0" cy="-6" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="6" cy="-2" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="4" cy="5" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="-4" cy="5" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="-6" cy="-2" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="2.5" fill="#ffd166" />
        </g>

        {/* Center Bottom Pastel Star */}
        <path
          d="M 220 86 L 223 93 L 230 94 L 225 99 L 226 106 L 220 102 L 214 106 L 215 99 L 210 94 L 217 93 Z"
          fill="#fff6cc"
          stroke="#d4a359"
          strokeWidth="1.2"
          filter="url(#softGlow)"
        />

        {/* Flower Mid-Right */}
        <g transform="translate(295, 93) scale(0.65)">
          <circle cx="0" cy="-6" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="6" cy="-2" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="4" cy="5" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="-4" cy="5" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="-6" cy="-2" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="2.5" fill="#ffd166" />
        </g>

        {/* Flower Right */}
        <g transform="translate(378, 86) scale(0.7)">
          <circle cx="0" cy="-6" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="6" cy="-2" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="4" cy="5" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="-4" cy="5" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="-6" cy="-2" r="3.5" fill="#fff" stroke="#cbb3eb" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="2.5" fill="#ffd166" />
        </g>

        {/* --- 4. Top-Left Heart Gem with Hanging Bell Charms --- */}
        <g transform="translate(30, 10)">
          {/* Heart Gem Body */}
          <path
            d="M 22 36 C 4 20 -4 4 6 -6 C 14 -14 22 -6 22 -6 C 22 -6 30 -14 38 -6 C 48 4 40 20 22 36 Z"
            fill="url(#heartGemGrad)"
            stroke="#ffffff"
            strokeWidth="2"
            filter="url(#softGlow)"
          />
          {/* Heart Inner Facet Highlight */}
          <path
            d="M 22 28 C 10 16 4 4 11 -2 C 16 -7 20 -2 22 -2 C 24 -2 28 -7 33 -2 C 40 4 34 16 22 28 Z"
            fill="none"
            stroke="rgba(255, 255, 255, 0.85)"
            strokeWidth="1.2"
          />
          {/* Sparkle on Heart */}
          <circle cx="14" cy="-1" r="2.5" fill="#ffffff" filter="url(#softGlow)" />
          <circle cx="19" cy="4" r="1.2" fill="#ffffff" />

          {/* Hanging Bell / Star Beads Chain on Left */}
          <g stroke="#caa7f7" strokeWidth="1" fill="none">
            <line x1="22" y1="36" x2="22" y2="48" strokeDasharray="1 3" strokeWidth="2" strokeLinecap="round" />
            {/* Dangling Little Star */}
            <path
              d="M 22 48 L 24 53 L 29 54 L 25 57 L 26 62 L 22 59 L 18 62 L 19 57 L 15 54 L 20 53 Z"
              fill="#ffe89e"
              stroke="#d4a359"
              strokeWidth="0.8"
            />
            <line x1="22" y1="62" x2="22" y2="70" strokeDasharray="1 3" strokeWidth="2" strokeLinecap="round" />
            {/* Dangling Bell */}
            <path
              d="M 17 70 C 17 68 27 68 27 70 L 29 77 C 29 79 15 79 15 77 Z"
              fill="#ffffff"
              stroke="#b596ea"
              strokeWidth="1"
            />
            <circle cx="22" cy="78" r="1.5" fill="#fbb040" />
          </g>
        </g>

        {/* --- 5. Top-Center Ribbon Bow with Crystal Star --- */}
        <g transform="translate(220, 16)">
          {/* Left Ribbon Wing */}
          <path
            d="M 0 0 C -12 -14 -32 -10 -36 2 C -40 14 -22 18 0 4 Z"
            fill="url(#ribbonGrad)"
            stroke="#a98fe6"
            strokeWidth="1.5"
          />
          <path d="M -8 -2 C -18 -8 -28 -5 -30 2" stroke="rgba(255,255,255,0.9)" strokeWidth="1" fill="none" />

          {/* Right Ribbon Wing */}
          <path
            d="M 0 0 C 12 -14 32 -10 36 2 C 40 14 22 18 0 4 Z"
            fill="url(#ribbonGrad)"
            stroke="#a98fe6"
            strokeWidth="1.5"
          />
          <path d="M 8 -2 C 18 -8 28 -5 30 2" stroke="rgba(255,255,255,0.9)" strokeWidth="1" fill="none" />

          {/* Ribbon Tails */}
          <path d="M -6 4 L -16 20 L -8 18 L 0 6 Z" fill="#d9c2ff" stroke="#a98fe6" strokeWidth="1" />
          <path d="M 6 4 L 16 20 L 8 18 L 0 6 Z" fill="#d9c2ff" stroke="#a98fe6" strokeWidth="1" />

          {/* Center Star Jewel */}
          <path
            d="M 0 -9 L 3 -3 L 9 0 L 3 3 L 0 9 L -3 3 L -9 0 L -3 -3 Z"
            fill="url(#starJewelGrad)"
            stroke="#ffffff"
            strokeWidth="1.2"
            filter="url(#softGlow)"
          />
          <circle cx="0" cy="0" r="2" fill="#ffffff" />
        </g>

        {/* --- 6. Top-Right Crescent Moon & Dangling Tassel Charm --- */}
        <g transform="translate(390, 8)">
          {/* Crescent Moon */}
          <path
            d="M 12 0 C 26 8 26 30 12 38 C 28 32 30 10 16 -2 C 15 -3 13 -2 12 0 Z"
            fill="url(#moonGrad)"
            stroke="#e0b85a"
            strokeWidth="1.2"
            filter="url(#softGlow)"
          />
          <circle cx="21" cy="14" r="1.5" fill="#ffffff" />

          {/* Big Ribbon Bow Behind/Beside Moon */}
          <g transform="translate(18, 22)">
            {/* Ribbon Wing */}
            <path
              d="M 0 0 C 10 -10 24 -6 26 4 C 28 14 14 16 0 2 Z"
              fill="url(#ribbonGrad)"
              stroke="#a98fe6"
              strokeWidth="1.2"
            />
            {/* Dangling Pearl Strand */}
            <line x1="12" y1="12" x2="12" y2="40" stroke="#caa7f7" strokeDasharray="1 3" strokeWidth="2.5" strokeLinecap="round" />
            
            {/* Diamond Crystal Charm */}
            <polygon points="12,42 16,48 12,54 8,48" fill="#e8d5ff" stroke="#a98fe6" strokeWidth="1" />
            <circle cx="12" cy="48" r="1.5" fill="#ffffff" />

            {/* Silk Tassel */}
            <path
              d="M 8 57 C 8 55 16 55 16 57 L 18 78 C 18 82 6 82 6 78 Z"
              fill="url(#ribbonGrad)"
              stroke="#9d7fe3"
              strokeWidth="1"
            />
            <line x1="8" y1="59" x2="16" y2="59" stroke="#ffd166" strokeWidth="1.5" />
            <line x1="9" y1="62" x2="8" y2="78" stroke="#a98fe6" strokeWidth="0.6" />
            <line x1="12" y1="62" x2="12" y2="79" stroke="#a98fe6" strokeWidth="0.6" />
            <line x1="15" y1="62" x2="16" y2="78" stroke="#a98fe6" strokeWidth="0.6" />
          </g>
        </g>

        {/* --- 7. Cross Sparkles across the banner --- */}
        <g fill="#ffffff" opacity="0.9" filter="url(#softGlow)">
          {/* Left Sparkle */}
          <path d="M 85 52 Q 85 57 90 57 Q 85 57 85 62 Q 85 57 80 57 Q 85 57 85 52 Z" />
          <circle cx="95" cy="46" r="1" fill="#fff" />
          
          {/* Right Sparkle */}
          <path d="M 345 54 Q 345 59 350 59 Q 345 59 345 64 Q 345 59 340 59 Q 345 59 345 54 Z" />
          <circle cx="338" cy="48" r="1" fill="#fff" />
        </g>
      </svg>

      {/* --- 8. Center Label Typography --- */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none pt-1 sm:pt-1.5 px-12">
        <span
          className={`font-heading text-lg sm:text-xl font-black tracking-wide transition-colors duration-300 drop-shadow-sm flex items-center gap-1.5 ${
            isDarkMode
              ? 'text-purple-100 group-hover:text-pink-200'
              : 'text-[#4a2366] group-hover:text-[#672e8c]'
          }`}
          style={{
            textShadow: isDarkMode
              ? '0 0 12px rgba(216, 180, 254, 0.4), 0 2px 4px rgba(0,0,0,0.6)'
              : '0 0 10px rgba(255, 255, 255, 0.9), 0 1px 2px rgba(255,255,255,0.8)',
          }}
        >
          {label}
        </span>
      </div>
    </button>
  );
};
