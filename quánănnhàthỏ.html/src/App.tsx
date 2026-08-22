/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ProfilePage } from './components/ProfilePage';
import { NovelMenuPage } from './components/NovelMenuPage';
import { ActiveTab } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [fontSize, setFontSize] = useState(16);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.style.fontSize = `${fontSize}px`;
  }, [fontSize]);

  return (
    <div className={`min-h-screen font-reader-sans flex flex-col relative overflow-x-hidden overflow-y-auto transition-colors duration-500 ${isDarkMode ? 'bg-gradient-to-b from-[#140b22] via-[#1c1031] to-[#0f071a] text-purple-200 dark' : 'bg-gradient-to-b from-[#dfd3fb] via-[#d5c6f8] to-[#cebcf6] text-purple-900'}`}>
      
      {/* Background Japanese Aesthetic Decorations inspired by tr.jpg */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        
        {/* --- Top Floating Fluffy Clouds (Mây nền phía trên) --- */}
        {/* Top Left Big Soft Cloud */}
        <div className="absolute -top-4 -left-6 w-64 sm:w-80 h-36 opacity-85" style={{ animation: 'floatCloud 8s ease-in-out infinite alternate' }}>
          <svg viewBox="0 0 200 100" className={`w-full h-full ${isDarkMode ? 'text-purple-400/25 drop-shadow-[0_4px_16px_rgba(168,85,247,0.2)]' : 'text-white/85 drop-shadow-[0_4px_14px_rgba(255,255,255,0.8)]'}`} fill="currentColor">
            <path d="M 30 70 A 24 24 0 0 1 48 34 A 36 36 0 0 1 112 28 A 30 30 0 0 1 162 44 A 24 24 0 0 1 184 70 A 18 18 0 0 1 168 86 L 36 86 A 18 18 0 0 1 30 70 Z" />
          </svg>
        </div>

        {/* Top Right Fluffy Cloud */}
        <div className="absolute -top-2 -right-8 w-72 sm:w-96 h-40 opacity-85" style={{ animation: 'floatCloud 10s ease-in-out infinite alternate-reverse' }}>
          <svg viewBox="0 0 200 100" className={`w-full h-full ${isDarkMode ? 'text-purple-300/25 drop-shadow-[0_4px_16px_rgba(168,85,247,0.2)]' : 'text-white/90 drop-shadow-[0_4px_14px_rgba(255,255,255,0.8)]'}`} fill="currentColor">
            <path d="M 25 70 A 22 22 0 0 1 45 38 A 40 40 0 0 1 118 30 A 32 32 0 0 1 168 46 A 22 22 0 0 1 188 70 A 18 18 0 0 1 172 86 L 30 86 A 18 18 0 0 1 25 70 Z" />
          </svg>
        </div>

        {/* Top Center-Right Small Wispy Cloud */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-48 sm:w-60 h-24 opacity-60" style={{ animation: 'floatCloud 7s ease-in-out infinite alternate' }}>
          <svg viewBox="0 0 200 100" className={`w-full h-full ${isDarkMode ? 'text-purple-400/20' : 'text-white/60 drop-shadow-[0_2px_8px_rgba(255,255,255,0.5)]'}`} fill="currentColor">
            <path d="M 35 65 A 20 20 0 0 1 55 38 A 32 32 0 0 1 112 32 A 26 26 0 0 1 148 48 A 20 20 0 0 1 165 65 L 35 65 Z" />
          </svg>
        </div>

        {/* Top Left Wavy Ribbon Swirl */}
        <svg className={`absolute -top-10 -left-10 w-48 h-48 ${isDarkMode ? 'text-purple-500/20' : 'text-[#bfa9f6]/40'}`} viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="18" strokeLinecap="round">
          <path d="M 30 180 C 60 100, 140 80, 190 20" />
        </svg>

        {/* Top Left Polka-Dot Heart */}
        <div className="absolute top-6 left-4 sm:left-12 w-24 h-24 opacity-80 animate-pulse" style={{ animationDuration: '4s' }}>
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <pattern id="dotPatternTopLeft" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
                <circle cx="6" cy="6" r="2.2" fill="#FFF" />
              </pattern>
            </defs>
            <path d="M 50 85 C 20 60 5 40 5 25 A 22 22 0 0 1 50 20 A 22 22 0 0 1 95 25 C 95 40 80 60 50 85 Z" fill={isDarkMode ? '#6c43b9' : '#b99ef7'} />
            <path d="M 50 85 C 20 60 5 40 5 25 A 22 22 0 0 1 50 20 A 22 22 0 0 1 95 25 C 95 40 80 60 50 85 Z" fill="url(#dotPatternTopLeft)" />
          </svg>
        </div>

        {/* Top Right Striped Heart */}
        <div className="absolute top-8 right-4 sm:right-14 w-24 h-24 opacity-85">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <pattern id="stripePatternTopRight" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="10" stroke="#FFF" strokeWidth="3.5" />
              </pattern>
            </defs>
            <path d="M 50 85 C 20 60 5 40 5 25 A 22 22 0 0 1 50 20 A 22 22 0 0 1 95 25 C 95 40 80 60 50 85 Z" fill={isDarkMode ? '#5a34a8' : '#9f82f2'} />
            <path d="M 50 85 C 20 60 5 40 5 25 A 22 22 0 0 1 50 20 A 22 22 0 0 1 95 25 C 95 40 80 60 50 85 Z" fill="url(#stripePatternTopRight)" />
          </svg>
        </div>

        {/* Top Right Nested Concentric Heart */}
        <div className="absolute top-32 right-2 sm:right-8 w-16 h-16 opacity-85">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path d="M 50 82 C 24 58 10 38 10 24 A 20 20 0 0 1 50 18 A 20 20 0 0 1 90 24 C 90 38 76 58 50 82 Z" fill={isDarkMode ? '#7b54cc' : '#c3adfc'} stroke="#FFF" strokeWidth="4" />
            <path d="M 50 68 C 32 48 22 34 22 24 A 14 14 0 0 1 50 20 A 14 14 0 0 1 78 24 C 78 34 68 48 50 68 Z" fill="#FFF" />
            <path d="M 50 56 C 38 42 30 32 30 24 A 10 10 0 0 1 50 21 A 10 10 0 0 1 70 24 C 70 32 62 42 50 56 Z" fill={isDarkMode ? '#522f9c' : '#9f82f2'} />
          </svg>
        </div>

        {/* Middle Left Purple Ribbon Loop Swirl (doodle 'e' spiral) */}
        <div className="absolute top-1/3 left-2 sm:left-6 w-20 h-20 opacity-85">
          <svg viewBox="0 0 100 100" className={`w-full h-full drop-shadow-sm ${isDarkMode ? 'text-[#9c7cf6]' : 'text-[#7B5BE6]'}`} fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 15 55 C 20 20, 65 15, 60 48 C 55 75, 20 60, 45 40 C 70 20, 85 65, 80 80" />
          </svg>
        </div>

        {/* Middle Left Striped Heart */}
        <div className="absolute top-1/2 left-4 sm:left-10 w-18 h-18 opacity-80">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <pattern id="stripePatternMidLeft" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="8" stroke="#FFF" strokeWidth="2.8" />
              </pattern>
            </defs>
            <path d="M 50 85 C 20 60 5 40 5 25 A 22 22 0 0 1 50 20 A 22 22 0 0 1 95 25 C 95 40 80 60 50 85 Z" fill={isDarkMode ? '#8256cf' : '#d2b8fc'} />
            <path d="M 50 85 C 20 60 5 40 5 25 A 22 22 0 0 1 50 20 A 22 22 0 0 1 95 25 C 95 40 80 60 50 85 Z" fill="url(#stripePatternMidLeft)" />
          </svg>
        </div>

        {/* Diamond Dot Matrix Cluster Left (9 dots in diamond grid) */}
        <div className="absolute top-[58%] left-8 sm:left-20 grid grid-cols-3 gap-2 opacity-75 rotate-45">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full ${isDarkMode ? 'bg-[#9f7efa]' : 'bg-[#7B5BE6]'}`}></div>
          ))}
        </div>

        {/* Middle Right Polka-Dot Heart */}
        <div className="absolute top-1/3 right-2 sm:right-6 w-24 h-24 opacity-80">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <pattern id="dotPatternMidRight" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="5" cy="5" r="2" fill="#FFF" />
              </pattern>
            </defs>
            <path d="M 50 85 C 20 60 5 40 5 25 A 22 22 0 0 1 50 20 A 22 22 0 0 1 95 25 C 95 40 80 60 50 85 Z" fill={isDarkMode ? '#744fc4' : '#c4adfc'} />
            <path d="M 50 85 C 20 60 5 40 5 25 A 22 22 0 0 1 50 20 A 22 22 0 0 1 95 25 C 95 40 80 60 50 85 Z" fill="url(#dotPatternMidRight)" />
          </svg>
        </div>

        {/* Middle Right Striped Heart */}
        <div className="absolute top-1/2 right-4 sm:right-10 w-20 h-20 opacity-85">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <pattern id="stripePatternMidRight" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                <line x1="0" y1="0" x2="0" y2="10" stroke="#FFF" strokeWidth="3" />
              </pattern>
            </defs>
            <path d="M 50 85 C 20 60 5 40 5 25 A 22 22 0 0 1 50 20 A 22 22 0 0 1 95 25 C 95 40 80 60 50 85 Z" fill={isDarkMode ? '#5d37ad' : '#8F75E8'} />
            <path d="M 50 85 C 20 60 5 40 5 25 A 22 22 0 0 1 50 20 A 22 22 0 0 1 95 25 C 95 40 80 60 50 85 Z" fill="url(#stripePatternMidRight)" />
          </svg>
        </div>

        {/* Diamond Dot Matrix Cluster Right (13 dots diamond) */}
        <div className="absolute top-[42%] right-10 sm:right-28 grid grid-cols-3 gap-2 opacity-75 rotate-45">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full ${isDarkMode ? 'bg-[#9f7efa]' : 'bg-[#7B5BE6]'}`}></div>
          ))}
        </div>

        {/* Bottom Right Concentric Double Heart */}
        <div className="absolute bottom-20 right-4 sm:right-14 w-22 h-22 opacity-90">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path d="M 50 86 C 20 60 5 40 5 24 A 22 22 0 0 1 50 18 A 22 22 0 0 1 95 24 C 95 40 80 60 50 86 Z" fill={isDarkMode ? '#532e9f' : '#7B5BE6'} />
            <path d="M 50 74 C 28 50 16 34 16 22 A 16 16 0 0 1 50 17 A 16 16 0 0 1 84 22 C 84 34 72 50 50 74 Z" fill="#FFF" />
            <path d="M 50 62 C 34 44 26 30 26 22 A 12 12 0 0 1 50 18 A 12 12 0 0 1 74 22 C 74 30 66 44 50 62 Z" fill={isDarkMode ? '#532e9f' : '#7B5BE6'} />
          </svg>
        </div>

        {/* Bottom Left Polka Dot Heart */}
        <div className="absolute bottom-16 left-4 sm:left-14 w-24 h-24 opacity-85">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <pattern id="dotPatternBotLeft" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                <circle cx="5" cy="5" r="2" fill="#FFF" />
              </pattern>
            </defs>
            <path d="M 50 85 C 20 60 5 40 5 25 A 22 22 0 0 1 50 20 A 22 22 0 0 1 95 25 C 95 40 80 60 50 85 Z" fill={isDarkMode ? '#7651c7' : '#c3adfc'} />
            <path d="M 50 85 C 20 60 5 40 5 25 A 22 22 0 0 1 50 20 A 22 22 0 0 1 95 25 C 95 40 80 60 50 85 Z" fill="url(#dotPatternBotLeft)" />
          </svg>
        </div>

        {/* Floating Pastel Diamonds / Rhombuses */}
        <div className={`absolute top-1/4 left-1/4 w-3.5 h-3.5 rotate-45 rounded-[2px] opacity-80 ${isDarkMode ? 'bg-[#9876e8]' : 'bg-[#bda4fa]'}`}></div>
        <div className={`absolute top-20 right-1/3 w-3 h-3 rotate-45 rounded-[2px] opacity-70 ${isDarkMode ? 'bg-[#9876e8]' : 'bg-[#bda4fa]'}`}></div>
        <div className={`absolute top-[48%] left-16 w-3 h-3 rotate-45 rounded-[2px] opacity-80 ${isDarkMode ? 'bg-[#a380f2]' : 'bg-[#9f82f2]'}`}></div>
        <div className={`absolute top-[65%] right-20 w-4 h-4 rotate-45 rounded-[2px] opacity-85 ${isDarkMode ? 'bg-[#a786f5]' : 'bg-[#bfa6f7]'}`}></div>
        <div className={`absolute bottom-32 left-1/3 w-3.5 h-3.5 rotate-45 rounded-[2px] opacity-75 ${isDarkMode ? 'bg-[#8963db]' : 'bg-[#8F75E8]'}`}></div>
        <div className={`absolute bottom-40 right-1/4 w-3 h-3 rotate-45 rounded-[2px] opacity-85 ${isDarkMode ? 'bg-[#a98af7]' : 'bg-[#cbb8fc]'}`}></div>

        {/* Solid Floating Dots */}
        <div className={`absolute top-12 left-28 w-2.5 h-2.5 rounded-full opacity-70 ${isDarkMode ? 'bg-[#9a77f5]' : 'bg-[#7B5BE6]'}`}></div>
        <div className={`absolute top-24 right-32 w-2 h-2 rounded-full opacity-75 ${isDarkMode ? 'bg-[#9a77f5]' : 'bg-[#7B5BE6]'}`}></div>
        <div className={`absolute top-1/2 left-6 w-2.5 h-2.5 rounded-full opacity-75 ${isDarkMode ? 'bg-[#9a77f5]' : 'bg-[#7B5BE6]'}`}></div>
        <div className={`absolute bottom-24 left-24 w-2.5 h-2.5 rounded-full opacity-75 ${isDarkMode ? 'bg-[#9a77f5]' : 'bg-[#7B5BE6]'}`}></div>
        <div className={`absolute bottom-32 right-12 w-2 h-2 rounded-full opacity-75 ${isDarkMode ? 'bg-[#9a77f5]' : 'bg-[#7B5BE6]'}`}></div>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center p-3 sm:p-6 z-10 w-full max-w-4xl mx-auto">
        {activeTab === 'home' ? (
          <ProfilePage 
            setActiveTab={setActiveTab} 
            fontSize={fontSize}
            setFontSize={setFontSize}
            isDarkMode={isDarkMode}
            setIsDarkMode={setIsDarkMode}
          />
        ) : (
          <NovelMenuPage 
            setActiveTab={setActiveTab}
            isDarkMode={isDarkMode}
            setIsDarkMode={setIsDarkMode}
            fontSize={fontSize}
            setFontSize={setFontSize}
          />
        )}
      </main>
    </div>
  );
}
