import React from 'react';

interface StarryCloudscapeProps {
  isDarkMode?: boolean;
  className?: string;
  variant?: 'cover' | 'background';
}

export const StarryCloudscape: React.FC<StarryCloudscapeProps> = ({
  isDarkMode = false,
  className = '',
  variant = 'cover'
}) => {
  return (
    <div className={`relative overflow-hidden w-full h-full select-none pointer-events-none ${className}`}>
      {/* Dynamic Keyframes for shooting stars, sparkles & cloud floating */}
      <style>{`
        @keyframes meteor1 {
          0% { transform: translate(140px, -80px) rotate(-35deg); opacity: 0; }
          4% { opacity: 1; }
          12% { transform: translate(-260px, 200px) rotate(-35deg); opacity: 0; }
          100% { transform: translate(-260px, 200px) rotate(-35deg); opacity: 0; }
        }
        @keyframes meteor2 {
          0% { transform: translate(180px, -100px) rotate(-38deg); opacity: 0; }
          6% { opacity: 0.9; }
          16% { transform: translate(-300px, 260px) rotate(-38deg); opacity: 0; }
          100% { transform: translate(-300px, 260px) rotate(-38deg); opacity: 0; }
        }
        @keyframes meteor3 {
          0% { transform: translate(100px, -60px) rotate(-32deg); opacity: 0; }
          3% { opacity: 1; }
          10% { transform: translate(-220px, 160px) rotate(-32deg); opacity: 0; }
          100% { transform: translate(-220px, 160px) rotate(-32deg); opacity: 0; }
        }
        @keyframes gentleCloudFloat {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-4px) scale(1.01); }
        }
        @keyframes twinkleGlow {
          0%, 100% { opacity: 0.4; transform: scale(0.85); }
          50% { opacity: 1; transform: scale(1.15); }
        }
        @keyframes softPulse {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; }
        }
      `}</style>

      {/* 1. Base Celestial Gradient Sky (Periwinkle Blue -> Lavender -> Soft Pastel Pink -> Peach/Lilac) */}
      <div 
        className={`absolute inset-0 transition-colors duration-700 ${
          isDarkMode 
            ? 'bg-gradient-to-b from-[#1c1335] via-[#2d1b4e] to-[#170e2c]' 
            : 'bg-gradient-to-b from-[#6b7ee6] via-[#948eed] to-[#dda4ed]'
        }`} 
      />

      {/* 2. Soft Nebula Radial Glows (like in the reference image) */}
      <div 
        className={`absolute top-2 left-1/4 w-72 h-44 rounded-full blur-2xl pointer-events-none transition-opacity duration-500 ${
          isDarkMode ? 'bg-purple-600/20' : 'bg-[#e49bf5]/45'
        }`} 
      />
      <div 
        className={`absolute top-6 right-1/4 w-60 h-40 rounded-full blur-2xl pointer-events-none transition-opacity duration-500 ${
          isDarkMode ? 'bg-pink-600/15' : 'bg-[#fbc2eb]/50'
        }`} 
      />
      <div 
        className={`absolute top-0 right-10 w-48 h-32 rounded-full blur-xl pointer-events-none ${
          isDarkMode ? 'bg-blue-600/15' : 'bg-[#98b8fb]/40'
        }`} 
      />

      {/* 3. Layered Puffy Pastel Cumulus Clouds (Exact shape matching b904f769ee102c9ec16792a6db9e7abe.jpg) */}
      
      {/* Top Atmosphere Wispy/Darker Lilac Clouds */}
      <div className="absolute top-[8%] -left-10 w-72 h-36 opacity-40">
        <svg viewBox="0 0 240 120" className={`w-full h-full ${isDarkMode ? 'text-purple-900/60' : 'text-[#6c5ec4]'}`} fill="currentColor">
          <circle cx="50" cy="80" r="40" />
          <circle cx="100" cy="60" r="48" />
          <circle cx="155" cy="70" r="42" />
          <circle cx="195" cy="85" r="32" />
        </svg>
      </div>

      <div className="absolute top-[12%] -right-8 w-64 h-36 opacity-35">
        <svg viewBox="0 0 220 120" className={`w-full h-full ${isDarkMode ? 'text-purple-900/60' : 'text-[#7967cb]'}`} fill="currentColor">
          <circle cx="55" cy="80" r="38" />
          <circle cx="110" cy="60" r="50" />
          <circle cx="165" cy="75" r="42" />
        </svg>
      </div>

      {/* Mid Atmosphere Floating Cloud Puffs */}
      <div className="absolute top-[32%] -left-6 w-52 h-28 opacity-45">
        <svg viewBox="0 0 180 100" className={`w-full h-full ${isDarkMode ? 'text-[#38235e]' : 'text-[#8d7eed]'}`} fill="currentColor">
          <circle cx="35" cy="65" r="32" />
          <circle cx="85" cy="50" r="40" />
          <circle cx="135" cy="60" r="34" />
        </svg>
      </div>

      <div className="absolute top-[28%] right-[22%] w-44 h-24 opacity-40">
        <svg viewBox="0 0 160 90" className={`w-full h-full ${isDarkMode ? 'text-[#38235e]' : 'text-[#9c8ef7]'}`} fill="currentColor">
          <circle cx="35" cy="60" r="30" />
          <circle cx="80" cy="45" r="36" />
          <circle cx="125" cy="55" r="28" />
        </svg>
      </div>

      {/* Main Cumulus Formations from reference image */}
      {/* 1. Left Fluffy Cloud Bank (Billowing upward ~45% height) */}
      <div className="absolute bottom-6 -left-8 w-60 sm:w-72 h-52 opacity-90" style={{ animation: 'gentleCloudFloat 8s ease-in-out infinite' }}>
        <svg viewBox="0 0 240 200" className={`w-full h-full ${isDarkMode ? 'text-[#361e59]' : 'text-[#f5c4ea]'}`} fill="currentColor">
          <circle cx="45" cy="140" r="45" />
          <circle cx="95" cy="115" r="52" />
          <circle cx="150" cy="130" r="42" />
          <circle cx="70" cy="75" r="42" />
          <circle cx="120" cy="70" r="38" />
          <circle cx="170" cy="100" r="32" />
          <rect x="0" y="130" width="240" height="70" />
        </svg>
      </div>

      {/* 2. Right Tall Cloud Tower (Distinctive staircase lobes in reference image rising up to 70% height) */}
      <div className="absolute bottom-4 -right-6 w-68 sm:w-84 h-72 opacity-95" style={{ animation: 'gentleCloudFloat 7s ease-in-out infinite alternate' }}>
        <svg viewBox="0 0 280 260" className={`w-full h-full ${isDarkMode ? 'text-[#3f256a]' : 'text-[#f8cbe9]'}`} fill="currentColor">
          {/* Top high lobe */}
          <circle cx="210" cy="55" r="42" />
          {/* Upper mid lobes */}
          <circle cx="230" cy="105" r="46" />
          <circle cx="175" cy="90" r="48" />
          {/* Mid lobes stepping down */}
          <circle cx="140" cy="135" r="50" />
          <circle cx="195" cy="155" r="55" />
          <circle cx="90" cy="165" r="46" />
          {/* Bottom fill */}
          <rect x="0" y="160" width="280" height="100" />
        </svg>
      </div>

      {/* 3. Rolling Lavender-Pink Cloud Mound across Middle Bottom */}
      <div className="absolute -bottom-2 left-0 right-0 h-36 opacity-95">
        <svg viewBox="0 0 800 150" preserveAspectRatio="none" className={`w-full h-full ${isDarkMode ? 'text-[#281544]' : 'text-[#fedaf1]'}`} fill="currentColor">
          <path d="M 0 150 L 0 80 
            C 30 55, 60 50, 95 70 
            C 130 35, 185 30, 230 60 
            C 275 25, 340 20, 395 55 
            C 440 30, 505 25, 550 60 
            C 595 15, 670 10, 725 50 
            C 760 30, 800 35, 800 65 
            L 800 150 Z" 
          />
        </svg>
      </div>

      {/* 4. Foreground Puffy White-Trim Scalloped Cloud Base (from bottom of reference image) */}
      <div className="absolute -bottom-0.5 left-0 right-0 h-20 z-10 opacity-95">
        <svg viewBox="0 0 800 90" preserveAspectRatio="none" className={`w-full h-full ${isDarkMode ? 'text-[#181126]' : 'text-white'}`} fill="currentColor">
          <path d="M 0 90 L 0 45 
            C 35 30, 80 25, 120 48 
            C 165 20, 230 15, 280 44 
            C 335 15, 410 10, 465 40 
            C 515 15, 580 12, 635 42 
            C 685 10, 755 15, 800 38 
            L 800 90 Z" 
          />
        </svg>
      </div>

      {/* 4. Shooting Stars with Glowing Particle Trails (Diagonals from Top-Right to Bottom-Left) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {/* Meteor 1: Upper Sky */}
        <div className="absolute top-10 right-16" style={{ animation: 'meteor1 5.5s ease-in-out infinite' }}>
          <div className="relative flex items-center">
            {/* Trail */}
            <div className="w-28 sm:w-36 h-[2px] bg-gradient-to-l from-white via-pink-200 to-transparent shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
            {/* Star Head */}
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-white -ml-2 drop-shadow-[0_0_8px_rgba(255,255,255,1)]" fill="currentColor">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
          </div>
        </div>

        {/* Meteor 2: Mid Sky */}
        <div className="absolute top-20 right-32" style={{ animation: 'meteor2 7.5s ease-in-out infinite', animationDelay: '2s' }}>
          <div className="relative flex items-center">
            <div className="w-20 sm:w-28 h-[1.5px] bg-gradient-to-l from-yellow-100 via-pink-100 to-transparent shadow-[0_0_6px_rgba(255,255,255,0.8)]" />
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-yellow-100 -ml-1.5 drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]" fill="currentColor">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
          </div>
        </div>

        {/* Meteor 3: Left Sky */}
        <div className="absolute top-6 left-48" style={{ animation: 'meteor3 6.8s ease-in-out infinite', animationDelay: '3.8s' }}>
          <div className="relative flex items-center">
            <div className="w-24 sm:w-32 h-[1.8px] bg-gradient-to-l from-cyan-100 via-white to-transparent shadow-[0_0_6px_rgba(255,255,255,0.8)]" />
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-cyan-100 -ml-1.5 drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]" fill="currentColor">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
          </div>
        </div>
      </div>

      {/* 5. Hanging Sparkle Strings / Twinkling Bead Drops (From reference artwork) */}
      <div className="absolute top-14 left-1/3 flex flex-col items-center opacity-70 z-10">
        <div className="w-[1px] h-6 bg-gradient-to-b from-white to-pink-200" />
        <div className="w-1.5 h-1.5 bg-white rounded-full drop-shadow-[0_0_4px_#fff]" />
        <div className="w-[1px] h-4 bg-gradient-to-b from-pink-200 to-transparent" />
      </div>

      <div className="absolute top-8 right-1/3 flex flex-col items-center opacity-65 z-10">
        <div className="w-[1px] h-8 bg-gradient-to-b from-yellow-100 to-pink-200" />
        <div className="w-1.5 h-1.5 bg-yellow-100 rounded-full drop-shadow-[0_0_4px_#fff]" />
      </div>

      {/* 6. Iconic 5-Point Pastel Tilted Stars (Exact arrangement from b904f769ee102c9ec16792a6db9e7abe.jpg) */}
      {/* Big White Star Upper Left */}
      <div className="absolute top-3 left-12 z-10 rotate-[12deg] drop-shadow-[0_0_10px_rgba(255,255,255,0.9)]">
        <svg viewBox="0 0 24 24" className="w-7 h-7 text-white fill-current animate-pulse" style={{ animationDuration: '3s' }}>
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
      </div>

      {/* Big Soft Pink Star Upper Right */}
      <div className="absolute top-6 right-20 z-10 rotate-[-15deg] drop-shadow-[0_0_10px_rgba(255,192,203,0.85)]">
        <svg viewBox="0 0 24 24" className="w-7 h-7 text-[#ffd1dc] fill-current animate-pulse" style={{ animationDuration: '3.5s', animationDelay: '0.8s' }}>
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
      </div>

      {/* Big White Star Center Floating above clouds */}
      <div className="absolute top-18 left-[45%] z-10 rotate-[8deg] drop-shadow-[0_0_12px_rgba(255,255,255,0.95)]">
        <svg viewBox="0 0 24 24" className="w-8 h-8 text-white fill-current animate-pulse" style={{ animationDuration: '4s', animationDelay: '1.2s' }}>
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
      </div>

      {/* Pale Periwinkle / Baby Blue Star Center-Left */}
      <div className="absolute top-16 left-28 z-10 rotate-[-8deg] drop-shadow-[0_0_8px_rgba(180,215,255,0.8)]">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#cce2ff] fill-current animate-pulse" style={{ animationDuration: '3.2s', animationDelay: '1.8s' }}>
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
      </div>

      {/* Pastel Pink Star Lower Left near clouds */}
      <div className="absolute top-28 left-16 z-10 rotate-[5deg] drop-shadow-[0_0_6px_rgba(255,210,230,0.8)]">
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#ffd6e7] fill-current animate-pulse" style={{ animationDuration: '3.1s', animationDelay: '0.6s' }}>
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
      </div>

      {/* Pale Cyan Star near right cloud bank */}
      <div className="absolute top-24 right-14 z-10 rotate-[15deg] drop-shadow-[0_0_6px_rgba(180,240,255,0.85)]">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-[#bdf2ff] fill-current animate-pulse" style={{ animationDuration: '2.5s', animationDelay: '1.7s' }}>
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
      </div>

      {/* White Star sitting on right cloud slope */}
      <div className="absolute top-32 right-28 z-10 rotate-[-10deg] drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]">
        <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 text-white fill-current animate-pulse" style={{ animationDuration: '3.4s', animationDelay: '1.1s' }}>
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
      </div>

      {/* 7. 4-Pointed Sparkling Diamond Cross Stars with Lens Flare Rays (Distinctive in the image) */}
      {/* Sparkling Star 1: Top Center-Left with wide beam */}
      <div className="absolute top-4 left-1/3 z-10" style={{ animation: 'twinkleGlow 4s ease-in-out infinite' }}>
        <svg viewBox="0 0 40 40" className="w-7 h-7 text-white drop-shadow-[0_0_8px_rgba(255,255,255,1)]">
          <path d="M 20 0 Q 20 16 36 20 Q 20 20 20 40 Q 20 20 4 20 Q 20 20 20 0 Z" fill="currentColor" />
          <circle cx="20" cy="20" r="2.5" fill="#FFF" />
        </svg>
      </div>

      {/* Sparkling Star 2: Mid Right with bright pink flare */}
      <div className="absolute top-26 right-36 z-10" style={{ animation: 'twinkleGlow 3.5s ease-in-out infinite', animationDelay: '1.5s' }}>
        <svg viewBox="0 0 40 40" className="w-6 h-6 text-[#ffbde2] drop-shadow-[0_0_8px_rgba(255,180,220,0.9)]">
          <path d="M 20 0 Q 20 16 36 20 Q 20 20 20 40 Q 20 20 4 20 Q 20 20 20 0 Z" fill="currentColor" />
          <circle cx="20" cy="20" r="2" fill="#FFF" />
        </svg>
      </div>

      {/* Sparkling Star 5: Floating in cloud gap */}
      <div className="absolute top-30 left-1/2 z-10" style={{ animation: 'twinkleGlow 3.8s ease-in-out infinite', animationDelay: '1.9s' }}>
        <svg viewBox="0 0 40 40" className="w-5 h-5 text-[#ffd9f3] drop-shadow-[0_0_6px_rgba(255,200,240,0.9)]">
          <path d="M 20 0 Q 20 16 36 20 Q 20 20 20 40 Q 20 20 4 20 Q 20 20 20 0 Z" fill="currentColor" />
        </svg>
      </div>

      {/* 8. Fine Twinkling Stardust, Glitter Dust & Glowing Microdots */}
      {/* Upper constellation speckles */}
      <div className="absolute top-4 left-20 w-1.5 h-1.5 bg-white rounded-full animate-ping opacity-80 z-10" style={{ animationDuration: '3s' }} />
      <div className="absolute top-8 left-1/4 w-1 h-1 bg-yellow-100 rounded-full animate-pulse opacity-90 z-10" />
      <div className="absolute top-2 left-1/2 w-1.5 h-1.5 bg-pink-100 rounded-full animate-pulse opacity-95 z-10" />
      <div className="absolute top-12 left-40 w-1 h-1 bg-cyan-100 rounded-full animate-pulse opacity-85 z-10" />
      <div className="absolute top-6 right-1/2 w-1.5 h-1.5 bg-white rounded-full animate-ping opacity-75 z-10" style={{ animationDuration: '4s', animationDelay: '1s' }} />
      <div className="absolute top-10 right-16 w-1 h-1 bg-pink-200 rounded-full animate-pulse opacity-90 z-10" />
      <div className="absolute top-14 right-8 w-1.5 h-1.5 bg-yellow-200 rounded-full animate-pulse opacity-90 z-10" />
      <div className="absolute top-20 right-1/4 w-1 h-1 bg-white rounded-full animate-pulse opacity-80 z-10" />
      <div className="absolute top-24 left-1/4 w-1.5 h-1.5 bg-white rounded-full animate-pulse opacity-90 z-10" />
      <div className="absolute top-28 right-1/2 w-1 h-1 bg-pink-100 rounded-full animate-pulse opacity-85 z-10" />
      <div className="absolute top-36 left-20 w-1.5 h-1.5 bg-cyan-100 rounded-full animate-pulse opacity-80 z-10" />
      <div className="absolute top-34 right-20 w-1 h-1 bg-white rounded-full animate-pulse opacity-90 z-10" />

      {/* Stardust Clusters (Tiny glitter field) */}
      <div className="absolute top-6 left-1/3 w-32 h-16 opacity-70 z-10 pointer-events-none">
        <div className="absolute top-1 left-2 w-0.5 h-0.5 bg-white rounded-full" />
        <div className="absolute top-3 left-8 w-1 h-1 bg-pink-100 rounded-full" />
        <div className="absolute top-6 left-4 w-0.5 h-0.5 bg-yellow-100 rounded-full" />
        <div className="absolute top-2 left-16 w-0.5 h-0.5 bg-white rounded-full" />
        <div className="absolute top-5 left-24 w-1 h-1 bg-cyan-100 rounded-full" />
        <div className="absolute top-8 left-20 w-0.5 h-0.5 bg-white rounded-full" />
        <div className="absolute top-10 left-12 w-0.5 h-0.5 bg-pink-200 rounded-full" />
      </div>

      <div className="absolute top-10 right-1/3 w-28 h-16 opacity-75 z-10 pointer-events-none">
        <div className="absolute top-2 left-3 w-0.5 h-0.5 bg-white rounded-full" />
        <div className="absolute top-4 left-10 w-1 h-1 bg-yellow-100 rounded-full" />
        <div className="absolute top-7 left-6 w-0.5 h-0.5 bg-pink-100 rounded-full" />
        <div className="absolute top-3 left-18 w-0.5 h-0.5 bg-cyan-100 rounded-full" />
        <div className="absolute top-8 left-22 w-0.5 h-0.5 bg-white rounded-full" />
      </div>
    </div>
  );
};
