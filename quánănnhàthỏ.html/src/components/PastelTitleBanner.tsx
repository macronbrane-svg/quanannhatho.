import React from 'react';

interface PastelTitleBannerProps {
  title?: string;
  isDarkMode?: boolean;
}

export const PastelTitleBanner: React.FC<PastelTitleBannerProps> = ({
  title = 'Quán ăn nhà thỏ',
  isDarkMode = false,
}) => {
  return (
    <div className="relative w-full max-w-[360px] sm:max-w-[400px] h-[90px] sm:h-[98px] mx-auto select-none flex items-center justify-center">
      <svg
        viewBox="0 0 440 108"
        className="w-full h-full drop-shadow-md transition-all duration-300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Main Title Banner Celestial Galaxy Gradient (Banner #1 in reference image: Violet Pink to Celestial Blue) */}
          <linearGradient id="celestialBgLight" x1="0%" y1="10%" x2="100%" y2="90%">
            <stop offset="0%" stopColor="#e8d5fc" />
            <stop offset="30%" stopColor="#f7d4fb" />
            <stop offset="65%" stopColor="#cbe5fe" />
            <stop offset="100%" stopColor="#bde0fd" />
          </linearGradient>

          <linearGradient id="celestialBgDark" x1="0%" y1="10%" x2="100%" y2="90%">
            <stop offset="0%" stopColor="#432168" />
            <stop offset="35%" stopColor="#4a1f64" />
            <stop offset="70%" stopColor="#1c2d66" />
            <stop offset="100%" stopColor="#173562" />
          </linearGradient>

          {/* Sky Blue Center Bow Gradient */}
          <linearGradient id="skyBowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#c5e4ff" />
            <stop offset="100%" stopColor="#90c8fc" />
          </linearGradient>

          {/* Iridescent Purple Heart Gem Gradient */}
          <radialGradient id="iriHeartGrad" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="25%" stopColor="#fce4ff" />
            <stop offset="60%" stopColor="#d3aeff" />
            <stop offset="100%" stopColor="#8d65e8" />
          </radialGradient>

          {/* Celestial Blue Heart Gem Gradient */}
          <radialGradient id="blueHeartGrad" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#d6eeff" />
            <stop offset="70%" stopColor="#8bc6fc" />
            <stop offset="100%" stopColor="#538fe0" />
          </radialGradient>

          {/* Gold Star Gradient */}
          <linearGradient id="goldStarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#ffe99c" />
            <stop offset="100%" stopColor="#f5be47" />
          </linearGradient>

          {/* Soft Glow Filter */}
          <filter id="celestialGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* --- 1. Scalloped Celestial Nebula Background Cloud Body --- */}
        <path
          d="M 42 22
             C 68 15, 98 18, 128 15
             C 160 12, 195 14, 220 14
             C 245 14, 280 12, 312 15
             C 342 18, 372 15, 396 22
             C 422 28, 432 46, 428 66
             C 422 86, 408 94, 382 94
             C 352 94, 322 96, 292 93
             C 258 90, 220 90, 182 90
             C 148 92, 118 94, 88 94
             C 58 94, 42 86, 30 74
             C 18 62, 19 40, 26 32
             C 30 25, 36 23, 42 22 Z"
          fill={isDarkMode ? "url(#celestialBgDark)" : "url(#celestialBgLight)"}
          stroke={isDarkMode ? "#6f5cb8" : "#99c4fa"}
          strokeWidth="2.5"
          className="transition-colors duration-300"
        />

        {/* Swirling Nebula Starlight Streaks inside (Banner #1 style) */}
        <path
          d="M 48 34 C 110 20, 190 48, 270 30 C 330 16, 380 34, 412 36"
          stroke={isDarkMode ? "rgba(180, 210, 255, 0.25)" : "rgba(255, 255, 255, 0.85)"}
          strokeWidth="7"
          strokeLinecap="round"
          filter="url(#celestialGlow)"
        />
        <path
          d="M 42 66 C 110 82, 210 60, 300 70 C 350 76, 388 64, 410 58"
          stroke={isDarkMode ? "rgba(240, 180, 255, 0.18)" : "rgba(255, 255, 255, 0.65)"}
          strokeWidth="5"
          strokeLinecap="round"
          filter="url(#celestialGlow)"
        />

        {/* --- 2. Top Draped Pearl Strings with Golden Mini Stars --- */}
        <g stroke={isDarkMode ? "#8ea8e6" : "#a8ccf8"} strokeWidth="1" fill="none">
          <path d="M 58 24 Q 130 33 195 22" strokeDasharray="1 3.5" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 245 22 Q 310 33 380 24" strokeDasharray="1 3.5" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Golden stars along top string */}
        <path d="M 88 24 L 90 19 L 95 21 L 91 24 L 92 29 L 88 25 L 84 29 L 85 24 L 81 21 L 86 19 Z" fill="url(#goldStarGrad)" stroke="#c48a27" strokeWidth="0.5" />
        <path d="M 160 25 L 162 21 L 166 22 L 163 25 L 164 29 L 160 26 L 157 29 L 158 25 L 154 22 L 159 21 Z" fill="url(#goldStarGrad)" stroke="#c48a27" strokeWidth="0.5" />
        <path d="M 285 25 L 287 21 L 291 22 L 288 25 L 289 29 L 285 26 L 282 29 L 283 25 L 279 22 L 284 21 Z" fill="url(#goldStarGrad)" stroke="#c48a27" strokeWidth="0.5" />
        <path d="M 355 24 L 357 19 L 362 21 L 358 24 L 359 29 L 355 25 L 351 29 L 352 24 L 348 21 L 353 19 Z" fill="url(#goldStarGrad)" stroke="#c48a27" strokeWidth="0.5" />

        {/* --- 3. Bottom Scalloped Border with Golden Star Jewels --- */}
        <g stroke={isDarkMode ? "#6f8cd4" : "#a8ccf8"} strokeWidth="1" fill="none">
          <path d="M 48 86 Q 130 96 220 92 Q 310 96 390 86" strokeDasharray="1 3.5" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Golden star charms along bottom edge */}
        <path d="M 68 86 L 70 82 L 74 83 L 71 86 L 72 90 L 68 87 L 65 90 L 66 86 L 62 83 L 67 82 Z" fill="url(#goldStarGrad)" stroke="#c48a27" strokeWidth="0.5" />
        <path d="M 135 91 L 137 87 L 141 88 L 138 91 L 139 95 L 135 92 L 132 95 L 133 91 L 129 88 L 134 87 Z" fill="url(#goldStarGrad)" stroke="#c48a27" strokeWidth="0.5" />
        
        {/* Center Bottom Big Golden Star */}
        <path
          d="M 220 84 L 223 91 L 231 92 L 225 98 L 227 105 L 220 101 L 213 105 L 215 98 L 209 92 L 217 91 Z"
          fill="url(#goldStarGrad)"
          stroke="#b87d1d"
          strokeWidth="1.2"
          filter="url(#celestialGlow)"
        />

        <path d="M 305 91 L 307 87 L 311 88 L 308 91 L 309 95 L 305 92 L 302 95 L 303 91 L 299 88 L 304 87 Z" fill="url(#goldStarGrad)" stroke="#c48a27" strokeWidth="0.5" />
        <path d="M 372 86 L 374 82 L 378 83 L 375 86 L 376 90 L 372 87 L 369 90 L 370 86 L 366 83 L 371 82 Z" fill="url(#goldStarGrad)" stroke="#c48a27" strokeWidth="0.5" />

        {/* --- 4. Top-Left Iridescent Violet Heart Gem with Dangling Bell (Banner #1 Left) --- */}
        <g transform="translate(28, 10)">
          {/* Heart Gem */}
          <path
            d="M 22 36 C 4 20 -4 4 6 -6 C 14 -14 22 -6 22 -6 C 22 -6 30 -14 38 -6 C 48 4 40 20 22 36 Z"
            fill="url(#iriHeartGrad)"
            stroke="#ffffff"
            strokeWidth="2"
            filter="url(#celestialGlow)"
          />
          <path
            d="M 22 28 C 10 16 4 4 11 -2 C 16 -7 20 -2 22 -2 C 24 -2 28 -7 33 -2 C 40 4 34 16 22 28 Z"
            fill="none"
            stroke="rgba(255, 255, 255, 0.85)"
            strokeWidth="1.2"
          />
          <circle cx="14" cy="-1" r="2.5" fill="#ffffff" filter="url(#celestialGlow)" />
          <circle cx="19" cy="4" r="1.2" fill="#ffffff" />

          {/* Dangling star and bell */}
          <g stroke="#b89bf2" strokeWidth="1" fill="none">
            <line x1="22" y1="36" x2="22" y2="48" strokeDasharray="1 3" strokeWidth="2" strokeLinecap="round" />
            <path
              d="M 22 48 L 24 53 L 29 54 L 25 57 L 26 62 L 22 59 L 18 62 L 19 57 L 15 54 L 20 53 Z"
              fill="url(#goldStarGrad)"
              stroke="#c48a27"
              strokeWidth="0.8"
            />
            <line x1="22" y1="62" x2="22" y2="70" strokeDasharray="1 3" strokeWidth="2" strokeLinecap="round" />
            <path
              d="M 17 70 C 17 68 27 68 27 70 L 29 77 C 29 79 15 79 15 77 Z"
              fill="#ffffff"
              stroke="#95b9f7"
              strokeWidth="1"
            />
            <circle cx="22" cy="78" r="1.5" fill="#fbb040" />
          </g>
        </g>

        {/* --- 5. Top-Center Sky Blue Ribbon Bow with Golden Star --- */}
        <g transform="translate(220, 16)">
          {/* Left Wing */}
          <path
            d="M 0 0 C -12 -14 -32 -10 -36 2 C -40 14 -22 18 0 4 Z"
            fill="url(#skyBowGrad)"
            stroke="#7cb0e8"
            strokeWidth="1.5"
          />
          <path d="M -8 -2 C -18 -8 -28 -5 -30 2" stroke="rgba(255,255,255,0.9)" strokeWidth="1" fill="none" />

          {/* Right Wing */}
          <path
            d="M 0 0 C 12 -14 32 -10 36 2 C 40 14 22 18 0 4 Z"
            fill="url(#skyBowGrad)"
            stroke="#7cb0e8"
            strokeWidth="1.5"
          />
          <path d="M 8 -2 C 18 -8 28 -5 30 2" stroke="rgba(255,255,255,0.9)" strokeWidth="1" fill="none" />

          {/* Ribbon Tails */}
          <path d="M -6 4 L -16 20 L -8 18 L 0 6 Z" fill="#b9dcff" stroke="#7cb0e8" strokeWidth="1" />
          <path d="M 6 4 L 16 20 L 8 18 L 0 6 Z" fill="#b9dcff" stroke="#7cb0e8" strokeWidth="1" />

          {/* Golden Star in Center of Bow */}
          <path
            d="M 0 -8 L 2.5 -2.5 L 8 0 L 2.5 2.5 L 0 8 L -2.5 2.5 L -8 0 L -2.5 -2.5 Z"
            fill="url(#goldStarGrad)"
            stroke="#ffffff"
            strokeWidth="1.2"
            filter="url(#celestialGlow)"
          />
          <circle cx="0" cy="0" r="1.8" fill="#ffffff" />
        </g>

        {/* --- 6. Top-Right Big Radiant Celestial Heart with Flowing Sky Ribbon Bow (Banner #1 Right) --- */}
        <g transform="translate(390, 8)">
          {/* Big Celestial Heart */}
          <path
            d="M 18 34 C 2 18 -6 4 4 -6 C 12 -14 18 -6 18 -6 C 18 -6 24 -14 32 -6 C 42 4 34 18 18 34 Z"
            fill="url(#blueHeartGrad)"
            stroke="#ffffff"
            strokeWidth="2"
            filter="url(#celestialGlow)"
          />
          <path
            d="M 18 26 C 7 14 2 4 8 -2 C 13 -6 16 -2 18 -2 C 20 -2 23 -6 28 -2 C 34 4 29 14 18 26 Z"
            fill="none"
            stroke="rgba(255, 255, 255, 0.9)"
            strokeWidth="1"
          />
          <circle cx="11" cy="-1" r="2.2" fill="#ffffff" />

          {/* Big Silky Ribbon Bow under/beside Heart */}
          <g transform="translate(0, 18)">
            {/* Left Big Wing */}
            <path
              d="M 0 6 C -14 -4 -30 2 -32 14 C -34 24 -18 24 0 10 Z"
              fill="url(#skyBowGrad)"
              stroke="#7cb0e8"
              strokeWidth="1.3"
            />
            {/* Flowing Big Ribbon Tails */}
            <path
              d="M -6 10 C -18 24 -24 45 -28 58 L -18 52 C -14 38 -8 24 0 14 Z"
              fill="#cbe6ff"
              stroke="#7cb0e8"
              strokeWidth="1"
            />
            <path
              d="M 4 10 C 6 25 10 46 8 60 L 16 54 C 18 40 12 24 6 12 Z"
              fill="#b0d8ff"
              stroke="#7cb0e8"
              strokeWidth="1"
            />
            {/* Dangling Pearl Strand with Crystal Star */}
            <line x1="-8" y1="18" x2="-8" y2="48" stroke="#8cbff8" strokeDasharray="1 3" strokeWidth="2.2" strokeLinecap="round" />
            <path
              d="M -8 48 L -6 53 L -1 54 L -5 57 L -4 62 L -8 59 L -12 62 L -11 57 L -15 54 L -10 53 Z"
              fill="url(#goldStarGrad)"
              stroke="#c48a27"
              strokeWidth="0.8"
            />
          </g>
        </g>

        {/* --- 7. Sparkle Crosses across the Banner --- */}
        <g fill="#ffffff" opacity="0.95" filter="url(#celestialGlow)">
          <path d="M 85 50 Q 85 55 90 55 Q 85 55 85 60 Q 85 55 80 55 Q 85 55 85 50 Z" />
          <circle cx="95" cy="44" r="1.2" fill="#fff" />
          <path d="M 338 52 Q 338 57 343 57 Q 338 57 338 62 Q 338 57 333 57 Q 338 57 338 52 Z" />
          <circle cx="330" cy="46" r="1.2" fill="#fff" />
        </g>
      </svg>

      {/* --- 8. Center Title Typography: Clean Cute Font --- */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none pt-1 sm:pt-1.5 px-14">
        <h1
          className={`font-heading text-xl sm:text-2xl font-black tracking-wide transition-colors duration-300 drop-shadow-sm flex items-center justify-center text-center ${
            isDarkMode
              ? 'text-purple-100'
              : 'text-[#32235c]'
          }`}
          style={{
            textShadow: isDarkMode
              ? '0 0 12px rgba(192, 132, 252, 0.4), 0 2px 4px rgba(0,0,0,0.6)'
              : '0 0 10px rgba(255, 255, 255, 0.95), 0 1px 2px rgba(255,255,255,0.85)',
          }}
        >
          {title}
        </h1>
      </div>
    </div>
  );
};
