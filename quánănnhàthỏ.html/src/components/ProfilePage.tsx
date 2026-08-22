import React, { useState } from 'react';
import { Settings, X, Sun, Moon } from 'lucide-react';
import { ActiveTab } from '../types';
import { StarryCloudscape } from './StarryCloudscape';
import { PastelRibbonBanner } from './PastelRibbonBanner';
import { PastelTitleBanner } from './PastelTitleBanner';
import profileAvatarUrl from '../assets/images/regenerated_image_1787412071754.png';

interface ProfilePageProps {
  setActiveTab: (tab: ActiveTab) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
  isDarkMode: boolean;
  setIsDarkMode: (mode: boolean) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ 
  setActiveTab, 
  fontSize, 
  setFontSize, 
  isDarkMode, 
  setIsDarkMode 
}) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Profile Header Card with Scalloped Edge & Memo Grid Style */}
      <div className={`rounded-3xl relative overflow-hidden shadow-lg transition-colors border-2 ${isDarkMode ? 'bg-[#181126]/95 border-purple-800/80 shadow-black/40 text-purple-100' : 'bg-white/95 border-[#d6c4fb] shadow-purple-900/10 text-purple-900'}`}>
        
        {/* Cover Image: Exact Cloud & Star Sky aesthetic matching reference image */}
        <div className="h-[380px] sm:h-[405px] relative overflow-hidden z-10">
          <StarryCloudscape isDarkMode={isDarkMode} />
          
          {/* Subtle smooth bottom wave divider */}
          <svg className={`absolute bottom-0 w-full h-8 transition-colors z-20 ${isDarkMode ? 'text-[#181126]' : 'text-white'}`} preserveAspectRatio="none" viewBox="0 0 1440 36">
            <path fill="currentColor" d="M0,18 C360,36 1080,0 1440,18 L1440,36 L0,36 Z"></path>
          </svg>
        </div>

        {/* Lower Body Section: Japanese Memo Pad Style with Graph Paper Grid & Scalloped Details */}
        <div 
          className="px-6 sm:px-10 pb-12 flex flex-col items-center -mt-[155px] sm:-mt-[165px] relative z-10"
          style={isDarkMode ? {
            backgroundColor: '#181126',
            backgroundImage: `
              linear-gradient(to right, rgba(167, 139, 250, 0.12) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(167, 139, 250, 0.12) 1px, transparent 1px)
            `,
            backgroundSize: '24px 24px'
          } : {
            backgroundColor: '#FAF8FF',
            backgroundImage: `
              linear-gradient(to right, rgba(186, 164, 245, 0.22) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(186, 164, 245, 0.22) 1px, transparent 1px)
            `,
            backgroundSize: '24px 24px'
          }}
        >
          {/* In-Card Cute Motif 1: Top-Right Concentric Heart Sticker */}
          <div className="absolute top-28 right-8 hidden sm:block w-10 h-10 opacity-80 rotate-[12deg] pointer-events-none select-none">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <path d="M 50 82 C 24 58 10 38 10 24 A 20 20 0 0 1 50 18 A 20 20 0 0 1 90 24 C 90 38 76 58 50 82 Z" fill="#b99ef7" stroke="#FFF" strokeWidth="4" />
              <path d="M 50 68 C 32 48 22 34 22 24 A 14 14 0 0 1 50 20 A 14 14 0 0 1 78 24 C 78 34 68 48 50 68 Z" fill="#FFF" />
              <path d="M 50 56 C 38 42 30 32 30 24 A 10 10 0 0 1 50 21 A 10 10 0 0 1 70 24 C 70 32 62 42 50 56 Z" fill="#7B5BE6" />
            </svg>
          </div>

          {/* In-Card Cute Motif 2: Floating Diamonds and Dot Grid Clusters */}
          <div className="absolute top-44 left-10 w-3 h-3 bg-[#bda4fa] rotate-45 rounded-[2px] opacity-75 pointer-events-none"></div>
          <div className="absolute top-40 right-14 w-3.5 h-3.5 bg-[#9f82f2] rotate-45 rounded-[2px] opacity-80 pointer-events-none"></div>
          <div className="absolute bottom-28 left-8 grid grid-cols-3 gap-1.5 opacity-60 rotate-45 pointer-events-none hidden sm:grid">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#8F75E8]"></div>
            ))}
          </div>
          <div className="absolute bottom-24 right-10 grid grid-cols-3 gap-1.5 opacity-60 rotate-45 pointer-events-none hidden sm:grid">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-[#8F75E8]"></div>
            ))}
          </div>
          
          {/* Custom Hand-Drawn Circular SVG Frame Wrapper matching the reference image */}
          <div className="relative w-[280px] h-[290px] mx-auto flex items-center justify-center group select-none">
            
            {/* The Actual Avatar Image (expanded to match the outer border of the frame at 50%, 52.27%) */}
            <div className="absolute left-1/2 top-[52.27%] -translate-x-1/2 -translate-y-1/2 -z-10 group-hover:scale-105 transition-transform duration-500 rounded-full overflow-hidden w-[156px] h-[156px] shadow-inner">
                <img 
                  src={profileAvatarUrl} 
                  alt="Avatar" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
            </div>

            {/* The Cute Lolita Bunny Scalloped Frame SVG with harmonious mauve/plum outline */}
            <svg viewBox="0 0 400 440" className="w-full h-full absolute inset-0 z-10 drop-shadow-md pointer-events-none overflow-visible">
               <defs>
                  {/* Chibi Bunny Definition (Clean, round and cute without protruding parts) */}
                  <g id="chibi-bunny">
                     {/* Bunny Ears */}
                     <path d="M -11 -10 C -16 -30, -3 -36, -2 -14 Z" fill="#FFF" stroke="#664660" strokeWidth="2.2" strokeLinejoin="round"/>
                     <path d="M 11 -10 C 16 -30, 3 -36, 2 -14 Z" fill="#FFF" stroke="#664660" strokeWidth="2.2" strokeLinejoin="round"/>
                     <path d="M -9 -13 C -12 -25, -4 -28, -4 -15 Z" fill="#FCE4EC"/>
                     <path d="M 9 -13 C 12 -25, 4 -28, 4 -15 Z" fill="#FCE4EC"/>
                     {/* Head */}
                     <ellipse cx="0" cy="0" rx="18" ry="15" fill="#FFF" stroke="#664660" strokeWidth="2.4"/>
                     {/* Eyes with sparkle shines */}
                     <circle cx="-6.5" cy="-1" r="2.2" fill="#4A3B47"/>
                     <circle cx="-5.5" cy="-2" r="0.8" fill="#FFF"/>
                     <circle cx="6.5" cy="-1" r="2.2" fill="#4A3B47"/>
                     <circle cx="7.5" cy="-2" r="0.8" fill="#FFF"/>
                     {/* Blush cheeks */}
                     <ellipse cx="-11.5" cy="3.5" rx="3.2" ry="1.8" fill="#F8BBD0"/>
                     <ellipse cx="11.5" cy="3.5" rx="3.2" ry="1.8" fill="#F8BBD0"/>
                     {/* Cute mouth & nose */}
                     <ellipse cx="0" cy="1" rx="1.2" ry="0.9" fill="#F48FB1"/>
                     <path d="M -2.5 3 Q 0 4.8 2.5 3" fill="none" stroke="#664660" strokeWidth="1.6" strokeLinecap="round"/>
                     {/* Tiny Symmetrical Pink Bow under chin */}
                     <path d="M 0 13 C -5 9, -7 16, 0 14" fill="#F8BBD0" stroke="#664660" strokeWidth="1.2"/>
                     <path d="M 0 13 C 5 9, 7 16, 0 14" fill="#F8BBD0" stroke="#664660" strokeWidth="1.2"/>
                     <circle cx="0" cy="13.5" r="1.8" fill="#F48FB1"/>
                  </g>

                  {/* Sparkle Star */}
                  <g id="mini-sparkle">
                     <path d="M 0 -7 Q 0 0 7 0 Q 0 0 0 7 Q 0 0 -7 0 Q 0 0 0 -7 Z" fill="#FFF" stroke="#664660" strokeWidth="1.2"/>
                  </g>
                  {/* Star charm */}
                  <g id="star-charm">
                     <path d="M 0 -8 L 2.5 -2.5 L 8 -2.5 L 3.5 1 L 5.5 7 L 0 3.5 L -5.5 7 L -3.5 1 L -8 -2.5 L -2.5 -2.5 Z" fill="#F8BBD0" stroke="#664660" strokeWidth="2" strokeLinejoin="round"/>
                  </g>
                  {/* Small Bow */}
                  <g id="small-bow">
                     <path d="M 0 0 C -12 -10, -18 10, 0 2" fill="#FCE4EC" stroke="#664660" strokeWidth="2.2"/>
                     <path d="M 0 0 C 12 -10, 18 10, 0 2" fill="#FCE4EC" stroke="#664660" strokeWidth="2.2"/>
                     <circle cx="0" cy="1" r="3.5" fill="#F8BBD0" stroke="#664660" strokeWidth="2"/>
                     <path d="M -2 2 Q -8 12 -12 16 M 2 2 Q 8 12 12 16" fill="none" stroke="#664660" strokeWidth="2" strokeLinecap="round"/>
                  </g>
               </defs>

               {/* 1. Big White Bunny Ears at Top Center (from behind) */}
               <g transform="translate(200, 120)">
                  {/* Left Ear */}
                  <path d="M -32 -20 C -45 -105, -5 -115, -12 -20 Z" fill="#FFF" stroke="#664660" strokeWidth="3.2" strokeLinejoin="round"/>
                  <path d="M -30 -25 C -38 -88, -12 -96, -16 -25 Z" fill="#FCE4EC"/>
                  {/* Right Ear */}
                  <path d="M 12 -20 C 5 -115, 45 -105, 32 -20 Z" fill="#FFF" stroke="#664660" strokeWidth="3.2" strokeLinejoin="round"/>
                  <path d="M 16 -25 C 12 -96, 38 -88, 30 -25 Z" fill="#FCE4EC"/>
                  {/* Tiny Ribbon in between ears */}
                  <g transform="translate(0, -28) scale(0.9)">
                     <use href="#small-bow"/>
                  </g>
               </g>

               {/* 2. Pure White Scallop / Petal Collar Layer (Behind the lace circle, centered at 200, 230) */}
               <g transform="translate(200, 230)">
                  {/* 12 Pure White Scallop Petals with Star Sparkles & soft pinkish-mauve outlines */}
                  {Array.from({ length: 12 }).map((_, i) => {
                     const angle = (i * 30);
                     return (
                        <g key={i} transform={`rotate(${angle}) translate(0, -125)`}>
                           {/* White Petal with delicate outline */}
                           <path d="M -35 15 C -42 -28, 42 -28, 35 15 Z" fill="#FFFFFF" stroke="#E2BBE9" strokeWidth="2.8" strokeLinejoin="round"/>
                           {/* Soft pink petal inner glow / accent */}
                           <path d="M -26 12 C -30 -16, 30 -16, 26 12 Z" fill="#FFF0F5" opacity="0.6"/>
                           {/* Sparkles on white petals */}
                           <circle cx="-12" cy="-6" r="1.5" fill="#F48FB1" opacity="0.8"/>
                           <circle cx="15" cy="-2" r="1.2" fill="#BA68C8" opacity="0.8"/>
                           <circle cx="0" cy="-14" r="1.8" fill="#F8BBD0" opacity="0.9"/>
                           <path d="M 8 -12 L 10 -8 L 14 -8 L 11 -5 L 12 -1 L 8 -4 L 4 -1 L 5 -5 L 2 -8 L 6 -8 Z" fill="#F48FB1" opacity="0.75"/>
                        </g>
                     );
                  })}
               </g>

               {/* 3. Outer Scalloped Lace Layer */}
               <g transform="translate(200, 230)">
                  {/* Double Lace Petal Ring */}
                  {Array.from({ length: 16 }).map((_, i) => {
                     const angle = (i * 22.5);
                     return (
                        <g key={i} transform={`rotate(${angle}) translate(0, -114)`}>
                           {/* Pure White Outer Scallop with soft pastel pink outline */}
                           <path d="M -26 12 C -30 -14, 30 -14, 26 12 Z" fill="#FFF" stroke="#F8BBD0" strokeWidth="2.5" strokeLinejoin="round"/>
                           {/* Inner Pink Scallop Line */}
                           <path d="M -20 10 C -22 -6, 22 -6, 20 10" fill="none" stroke="#F48FB1" strokeWidth="2"/>
                           {/* Tiny stitch dot */}
                           <circle cx="0" cy="1" r="2.2" fill="#F48FB1"/>
                        </g>
                     );
                  })}

                  {/* Clean Circular Opening for Avatar */}
                  <circle cx="0" cy="0" r="88" fill="none" stroke="#FFF" strokeWidth="8"/>
                  <circle cx="0" cy="0" r="92" fill="none" stroke="#F8BBD0" strokeWidth="2.2" strokeDasharray="5 5"/>
                  <circle cx="0" cy="0" r="84" fill="none" stroke="#F48FB1" strokeWidth="1.5"/>

                  {/* Floating Stars along border */}
                  <use href="#star-charm" x="-75" y="35" transform="rotate(-15) scale(0.9)"/>
                  <use href="#star-charm" x="78" y="28" transform="rotate(20) scale(0.9)"/>
                  <use href="#star-charm" x="65" y="-55" transform="rotate(10) scale(0.8)"/>
                  <use href="#star-charm" x="-10" y="-85" transform="rotate(5) scale(1)"/>
                  <use href="#star-charm" x="-20" y="86" transform="rotate(-10) scale(0.85)"/>
                  <use href="#star-charm" x="25" y="86" transform="rotate(15) scale(0.85)"/>

                  {/* Little Small Bows on the outer lace edge only (outside avatar area) */}
                  <g transform="translate(-105, -20) rotate(-45) scale(0.85)"><use href="#small-bow"/></g>
                  <g transform="translate(105, -45) rotate(40) scale(0.85)"><use href="#small-bow"/></g>
                  <g transform="translate(110, 45) rotate(70) scale(0.85)"><use href="#small-bow"/></g>
                  <g transform="translate(-90, 70) rotate(-60) scale(0.85)"><use href="#small-bow"/></g>
                  <g transform="translate(0, 105) rotate(0) scale(0.9)"><use href="#small-bow"/></g>

                  {/* Bottom Center Chibi Bunny Face sitting on the lace */}
                  <g transform="translate(0, 78) scale(0.95)">
                     <use href="#chibi-bunny"/>
                  </g>
               </g>

               {/* 4. Floating 4 Outer Chibi Bunnies around the frame */}
               {/* Top Left Floating Bunny */}
               <g transform="translate(90, 115) rotate(-25) scale(0.95)">
                  <use href="#chibi-bunny"/>
               </g>

               {/* Top Right Floating Bunny */}
               <g transform="translate(310, 115) rotate(25) scale(0.95)">
                  <use href="#chibi-bunny"/>
               </g>

               {/* Bottom Left Floating Bunny */}
               <g transform="translate(75, 335) rotate(-15) scale(0.9)">
                  <use href="#chibi-bunny"/>
               </g>

               {/* Bottom Right Floating Bunny */}
               <g transform="translate(325, 335) rotate(15) scale(0.9)">
                  <use href="#chibi-bunny"/>
               </g>

               {/* 5. Extra Mini Sparkles & Magic Stars */}
               <use href="#mini-sparkle" x="55" y="240" />
               <use href="#mini-sparkle" x="350" y="225" />
               <use href="#mini-sparkle" x="140" y="380" />
               <use href="#mini-sparkle" x="260" y="385" />
               <use href="#mini-sparkle" x="195" y="100" />
               <circle cx="340" cy="275" r="2" fill="#F8BBD0" stroke="#664660" strokeWidth="1"/>
               <circle cx="70" cy="270" r="2" fill="#F8BBD0" stroke="#664660" strokeWidth="1"/>
            </svg>
          </div>

          {/* Unified Central Content Stack with Even Spacing & Balanced Widths */}
          <div className="w-full max-w-[360px] sm:max-w-[400px] flex flex-col items-center gap-5 mt-1 relative z-10">
            {/* Title Banner */}
            <PastelTitleBanner 
              title="Quán ăn nhà thỏ"
              isDarkMode={isDarkMode}
            />
            
            {/* Quote / Bio Box */}
            <div className={`w-full p-4 sm:p-5 rounded-2xl border relative shadow-xs transition-colors ${isDarkMode ? 'border-purple-700/50 bg-[#25183d] text-purple-200' : 'border-pink-200/60 bg-[#fbefff] text-purple-900'}`}>
               <div className="absolute -top-3.5 -left-1.5 text-2xl text-purple-400 select-none">❝</div>
               <p className={`text-sm font-medium leading-relaxed px-3 text-center ${isDarkMode ? 'text-purple-200' : 'text-purple-900'}`}>
                 Góc nhỏ nướng bánh và kể chuyện. Nhâm nhi một tách trà, thưởng thức bánh ngọt và lạc vào những trang sách màu tím mộng mơ. 🍰🐰
               </p>
               <div className="absolute -bottom-4.5 -right-1.5 text-2xl text-purple-400 rotate-180 select-none">❝</div>
            </div>

            {/* Menu Action Banner */}
            <PastelRibbonBanner 
              onClick={() => setActiveTab('bookshelf')}
              isDarkMode={isDarkMode}
              label="Vào menu quán ăn"
            />
            
            {/* Settings Button */}
            <div className="flex justify-center pt-1">
               <button 
                 onClick={() => setIsSettingsOpen(true)}
                 className={`border-2 px-7 py-2 rounded-full font-bold shadow-xs transition-all flex items-center gap-2 text-sm ${isDarkMode ? 'bg-[#281c3d] text-purple-200 border-purple-700/80 hover:bg-[#342450]' : 'bg-white text-purple-500 border-purple-100 hover:border-purple-200 hover:bg-purple-50'}`}
               >
                 <Settings className="w-4 h-4" />
                 Cài đặt
               </button>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      {isSettingsOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className={`p-6 rounded-3xl w-full max-w-sm relative shadow-xl ${isDarkMode ? 'bg-gray-800 text-white border border-gray-700' : 'bg-white text-purple-900'}`}>
             <button onClick={() => setIsSettingsOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-pink-500 transition-colors"><X /></button>
             <h2 className="text-xl font-bold mb-6 font-heading">Cài đặt hiển thị</h2>
             
             {/* Font Size Settings */}
             <div className="mb-6">
                <label className="block text-sm font-bold mb-3 opacity-80">Cỡ chữ (Font Size)</label>
                <div className="flex items-center gap-4 bg-black/5 p-2 rounded-2xl justify-between">
                   <button 
                     onClick={() => setFontSize(Math.max(12, fontSize - 1))} 
                     className={`w-10 h-10 flex items-center justify-center rounded-xl shadow-sm hover:text-pink-500 font-bold transition-colors ${isDarkMode ? 'bg-gray-700' : 'bg-white'}`}
                   >A-</button>
                   <span className="font-medium text-lg">{fontSize}px</span>
                   <button 
                     onClick={() => setFontSize(Math.min(24, fontSize + 1))} 
                     className={`w-10 h-10 flex items-center justify-center rounded-xl shadow-sm hover:text-pink-500 font-bold transition-colors ${isDarkMode ? 'bg-gray-700' : 'bg-white'}`}
                   >A+</button>
                </div>
             </div>

             {/* Dark Mode Settings */}
             <div>
                <label className="block text-sm font-bold mb-3 opacity-80">Chế độ nền (Theme)</label>
                <div className="flex gap-3">
                   <button 
                     onClick={() => setIsDarkMode(false)} 
                     className={`flex-1 py-2.5 rounded-xl flex items-center justify-center gap-2 font-bold transition-colors ${!isDarkMode ? 'bg-pink-400 text-white shadow-md shadow-pink-200' : 'bg-black/5 hover:bg-black/10'}`}
                   >
                     <Sun size={18}/> Sáng
                   </button>
                   <button 
                     onClick={() => setIsDarkMode(true)} 
                     className={`flex-1 py-2.5 rounded-xl flex items-center justify-center gap-2 font-bold transition-colors ${isDarkMode ? 'bg-indigo-500 text-white shadow-md shadow-indigo-900' : 'bg-black/5 hover:bg-black/10 text-gray-600'}`}
                   >
                     <Moon size={18}/> Tối
                   </button>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};
