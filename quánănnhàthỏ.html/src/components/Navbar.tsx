import React, { useState } from 'react';
import { BookOpen, Sparkles, Compass, Trophy, Bookmark, PenTool, Search, Heart, X, Moon, Sun } from 'lucide-react';
import { ActiveTab } from '../types';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  savedCount: number;
  openAuthorStudio: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  savedCount,
  openAuthorStudio,
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-purple-100/80 shadow-xs">
      {/* Cute top announcement bar */}
      <div className="bg-gradient-to-r from-purple-500 via-pink-400 to-indigo-500 text-white text-xs py-1 px-4 text-center font-medium flex items-center justify-center gap-2 shadow-inner">
        <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
        <span>Chào mừng bạn đến với Quán ăn nhà thỏ - Không gian truyện chữ pastel ngọt ngào & ấm áp ✨</span>
        <span className="hidden sm:inline bg-white/20 px-2 py-0.5 rounded-full text-[10px] ml-1">Mới cập nhật</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand Logo */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group select-none"
            id="brand-logo-btn"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-400 via-purple-500 to-indigo-500 flex items-center justify-center shadow-md shadow-purple-200 group-hover:scale-105 transition-transform duration-300 relative">
              <BookOpen className="w-6 h-6 text-white" />
              <span className="absolute -top-1 -right-1 text-xs">✨</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-xl sm:text-2xl text-purple-950 tracking-tight font-heading group-hover:text-purple-600 transition-colors">
                  Quán ăn
                </span>
                <span className="text-xs bg-purple-100 text-purple-700 font-semibold px-2 py-0.5 rounded-full border border-purple-200">
                  nhà thỏ
                </span>
              </div>
              <p className="text-[11px] text-purple-400 font-medium hidden sm:block">
                Tiệm truyện chữ Pastel • Đọc & Sáng tác
              </p>
            </div>
          </div>

          {/* Search bar in header (Desktop) */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8 relative">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Tìm truyện, tên tác giả, thể loại (#ngọtsủng, #xuyênkhông)..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value && activeTab !== 'explore') {
                    setActiveTab('explore');
                  }
                }}
                className="w-full pl-10 pr-10 py-2 text-sm bg-purple-50/70 hover:bg-purple-50 focus:bg-white text-purple-900 placeholder:text-purple-300 rounded-2xl border border-purple-200/80 focus:border-purple-400 focus:outline-hidden focus:ring-3 focus:ring-purple-200/50 transition-all shadow-2xs"
                id="search-input-main"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-400 hover:text-purple-600 p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'home'
                  ? 'bg-purple-100/90 text-purple-800 shadow-2xs'
                  : 'text-purple-700/80 hover:text-purple-900 hover:bg-purple-50'
              }`}
              id="nav-home-btn"
            >
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span className="hidden sm:inline">Trang chủ</span>
            </button>

            <button
              onClick={() => setActiveTab('explore')}
              className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'explore'
                  ? 'bg-purple-100/90 text-purple-800 shadow-2xs'
                  : 'text-purple-700/80 hover:text-purple-900 hover:bg-purple-50'
              }`}
              id="nav-explore-btn"
            >
              <Compass className="w-4 h-4 text-purple-500" />
              <span>Khám phá</span>
            </button>

            <button
              onClick={() => setActiveTab('bookshelf')}
              className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 relative ${
                activeTab === 'bookshelf'
                  ? 'bg-purple-100/90 text-purple-800 shadow-2xs'
                  : 'text-purple-700/80 hover:text-purple-900 hover:bg-purple-50'
              }`}
              id="nav-bookshelf-btn"
            >
              <Bookmark className="w-4 h-4 text-purple-500" />
              <span>Tủ sách</span>
              {savedCount > 0 && (
                <span className="bg-pink-400 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-2xs">
                  {savedCount}
                </span>
              )}
            </button>

            {/* Author Studio CTA Button */}
            <button
              onClick={() => {
                setActiveTab('studio');
                openAuthorStudio();
              }}
              className="ml-1 sm:ml-2 bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-3.5 sm:px-4 py-2 rounded-xl text-sm font-bold shadow-sm shadow-purple-300/60 hover:shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
              id="nav-author-studio-btn"
            >
              <PenTool className="w-4 h-4 text-purple-200" />
              <span className="hidden xs:inline">Đăng Truyện</span>
              <span className="xs:hidden">Viết</span>
            </button>
          </nav>
        </div>

        {/* Mobile Search Input */}
        <div className="md:hidden pb-3 pt-1">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm truyện, tác giả, thể loại..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value && activeTab !== 'explore') {
                  setActiveTab('explore');
                }
              }}
              className="w-full pl-10 pr-9 py-2 text-sm bg-purple-50/80 text-purple-900 placeholder:text-purple-300 rounded-xl border border-purple-200 focus:outline-hidden focus:ring-2 focus:ring-purple-300"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-purple-400 p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
