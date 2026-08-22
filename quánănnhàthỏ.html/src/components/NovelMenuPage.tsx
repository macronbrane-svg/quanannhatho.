import React, { useState, useMemo } from 'react';
import { 
  Search, 
  X, 
  ArrowLeft,
  Settings,
  BookOpen, 
  Sparkles, 
  Eye, 
  Heart, 
  Bookmark, 
  Clock,
  Play,
  List,
  ChevronRight,
  TrendingUp,
  ArrowLeftRight,
  CheckCircle2,
  Sun,
  Moon
} from 'lucide-react';
import { ActiveTab, Story, Chapter } from '../types';
import { INITIAL_STORIES, GENRES_LIST } from '../data/initialStories';

interface NovelMenuPageProps {
  setActiveTab: (tab: ActiveTab) => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
}

export const NovelMenuPage: React.FC<NovelMenuPageProps> = ({
  setActiveTab,
  isDarkMode,
  setIsDarkMode,
  fontSize,
  setFontSize,
}) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [stories, setStories] = useState<Story[]>(INITIAL_STORIES);
  
  // Navigation within Menu
  // 'menu': Trang 2 (Danh sách truyện)
  // 'detail': Trang giới thiệu truyện
  // 'reader': Trang đọc chapter
  const [currentView, setCurrentView] = useState<'menu' | 'detail' | 'reader'>('menu');
  const [selectedStory, setSelectedStory] = useState<Story | null>(INITIAL_STORIES[0] || null);
  const [currentChapter, setCurrentChapter] = useState<Chapter | null>(null);
  
  // Track last read chapter per story: storyId -> chapterNumber
  const [readingProgress, setReadingProgress] = useState<Record<string, number>>({
    'story-1': 1,
  });

  const [savedStoryIds, setSavedStoryIds] = useState<string[]>(['story-1']);
  const [likedStoryIds, setLikedStoryIds] = useState<string[]>(['story-1']);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Tất cả');
  // Sort/Filter mode: 'updated' (Mới cập nhật - mặc định) | 'completed' (Đã hoàn thành) | 'views' (Lượt đọc từ cao xuống thấp)
  const [activeSortFilter, setActiveSortFilter] = useState<'updated' | 'completed' | 'views'>('updated');

  // Filter & sort stories based on query, genre, and active category (updated, completed, views)
  const filteredStories = useMemo(() => {
    let result = stories.filter((story) => {
      const query = searchQuery.toLowerCase().trim();
      const matchesQuery = 
        !query ||
        story.title.toLowerCase().includes(query) ||
        story.genres.some(g => g.toLowerCase().includes(query)) ||
        story.tags.some(t => t.toLowerCase().includes(query)) ||
        story.description.toLowerCase().includes(query);

      const matchesGenre = 
        selectedGenre === 'Tất cả' || 
        story.genres.includes(selectedGenre);

      return matchesQuery && matchesGenre;
    });

    if (activeSortFilter === 'completed') {
      result = result.filter(s => s.status === 'completed');
    } else if (activeSortFilter === 'views') {
      result = [...result].sort((a, b) => b.views - a.views);
    } else {
      // 'updated' - sắp xếp truyện mới cập nhật / đăng chương từ mới nhất tới lâu nhất
      result = [...result].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    }

    return result;
  }, [stories, searchQuery, selectedGenre, activeSortFilter]);

  const handleOpenStory = (story: Story) => {
    setSelectedStory(story);
    setCurrentView('detail');
  };

  const handleReadFromStart = (story: Story) => {
    if (story.chapters && story.chapters.length > 0) {
      setSelectedStory(story);
      setCurrentChapter(story.chapters[0]);
      setReadingProgress(prev => ({ ...prev, [story.id]: 1 }));
      setCurrentView('reader');
    }
  };

  const handleContinueReading = (story: Story) => {
    if (!story.chapters || story.chapters.length === 0) return;
    const lastChapterNum = readingProgress[story.id] || 1;
    const targetChap = story.chapters.find(c => c.chapterNumber === lastChapterNum) || story.chapters[0];
    
    setSelectedStory(story);
    setCurrentChapter(targetChap);
    setCurrentView('reader');
  };

  const handleOpenChapter = (story: Story, chapter: Chapter) => {
    setSelectedStory(story);
    setCurrentChapter(chapter);
    setReadingProgress(prev => ({ ...prev, [story.id]: chapter.chapterNumber }));
    setCurrentView('reader');
  };

  const toggleSave = (storyId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedStoryIds(prev => 
      prev.includes(storyId) ? prev.filter(id => id !== storyId) : [...prev, storyId]
    );
  };

  const toggleLike = (storyId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedStoryIds(prev => {
      const isLiked = prev.includes(storyId);
      setStories(stories.map(s => {
        if (s.id === storyId) {
          return { ...s, likes: isLiked ? s.likes - 1 : s.likes + 1 };
        }
        return s;
      }));
      return isLiked ? prev.filter(id => id !== storyId) : [...prev, storyId];
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center select-none py-2">
      {/* Outer Glow & Border Card matching Page 1 Profile memo card */}
      <div 
        className={`w-full rounded-[38px] p-5 sm:p-7 border-2 relative transition-all duration-300 ${
          isDarkMode 
            ? 'bg-[#1e1333] border-purple-800/80 shadow-[0_10px_40px_rgba(10,5,20,0.85)] text-purple-100' 
            : 'bg-[#fffafc] border-pink-200/90 shadow-[0_12px_44px_rgba(200,180,240,0.55)] text-purple-950'
        }`}
      >
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 rounded-[36px] overflow-hidden pointer-events-none opacity-30">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="menuGridPattern" width="22" height="22" patternUnits="userSpaceOnUse">
                <path d="M 22 0 L 0 0 0 22" fill="none" stroke={isDarkMode ? '#8c5cd9' : '#e4d3f5'} strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#menuGridPattern)" />
          </svg>
        </div>

        {/* Decorative Scalloped Inner Lace Border */}
        <div 
          className="absolute inset-2.5 sm:inset-3 rounded-[30px] border border-dashed pointer-events-none transition-colors duration-300 opacity-60 z-0"
          style={{ borderColor: isDarkMode ? '#9a64d9' : '#f0bfe0' }} 
        />

        {/* ========================================================================= */}
        {/* VIEW 1: TRANG 2 - MENU QUÁN ĂN (DANH SÁCH CÁC BỘ TRUYỆN)                  */}
        {/* ========================================================================= */}
        {currentView === 'menu' && (
          <div className="relative z-10 flex flex-col items-center w-full pt-1">
            
            {/* Top Bar: Quay lại cửa hàng (Top Left) & Cài đặt (Top Right) */}
            <div className="w-full flex items-center justify-between gap-3 mb-3.5">
              <button
                onClick={() => setActiveTab('home')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 border cursor-pointer ${
                  isDarkMode 
                    ? 'bg-purple-950/80 border-purple-700/80 text-purple-200 hover:bg-purple-900 shadow-2xs hover:scale-105 active:scale-95' 
                    : 'bg-white border-pink-200 text-purple-700 hover:bg-pink-50 shadow-2xs hover:scale-105 active:scale-95'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Quay lại cửa hàng</span>
              </button>

              <button
                onClick={() => setIsSettingsOpen(true)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 border cursor-pointer ${
                  isDarkMode 
                    ? 'bg-purple-950/80 border-purple-700/80 text-purple-200 hover:bg-purple-900 shadow-2xs hover:scale-105 active:scale-95' 
                    : 'bg-white border-pink-200 text-purple-700 hover:bg-pink-50 shadow-2xs hover:scale-105 active:scale-95'
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Cài đặt</span>
              </button>
            </div>

            {/* --- SEARCH BAR (Thanh tìm kiếm) --- */}
            <div className="w-full max-w-xl mb-3 relative">
              <div 
                className={`flex items-center w-full rounded-2xl border px-3.5 py-2.5 transition-all duration-300 shadow-2xs ${
                  isDarkMode 
                    ? 'bg-[#291b42] border-purple-600/60 focus-within:border-purple-400 focus-within:shadow-[0_0_15px_rgba(168,85,247,0.25)]' 
                    : 'bg-white/95 border-pink-200 focus-within:border-purple-400 focus-within:shadow-[0_0_15px_rgba(236,72,153,0.2)]'
                }`}
              >
                <Search className="w-4 h-4 text-purple-400 mr-2.5 shrink-0" />
                <input
                  type="text"
                  placeholder="Tìm kiếm truyện, thể loại (#ngọtsủng, #thanhxuân)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-sm text-purple-950 dark:text-purple-100 placeholder:text-purple-300 dark:placeholder:text-purple-500/70 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="text-purple-400 hover:text-purple-600 p-1 rounded-full hover:bg-purple-100 dark:hover:bg-purple-800 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* --- GENRE FILTER CHIPS (Thể loại) --- */}
            <div className="w-full max-w-xl mb-2.5 overflow-x-auto pb-1.5 scrollbar-none flex items-center gap-1.5">
              {GENRES_LIST.map((genre) => {
                const isSelected = selectedGenre === genre;
                return (
                  <button
                    key={genre}
                    onClick={() => setSelectedGenre(genre)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 cursor-pointer border ${
                      isSelected
                        ? isDarkMode
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-purple-400 shadow-xs'
                          : 'bg-gradient-to-r from-purple-400 to-pink-400 text-white border-pink-300 shadow-xs'
                        : isDarkMode
                          ? 'bg-[#291a45] text-purple-300 border-purple-800/80 hover:bg-[#342258]'
                          : 'bg-white/80 text-purple-700 border-pink-100 hover:bg-pink-50'
                    }`}
                  >
                    {genre === 'Tất cả' && '✨ '}
                    {genre}
                  </button>
                );
              })}
            </div>

            {/* --- CÁC MỤC LỌC/SẮP XẾP: MỚI CẬP NHẬT | ĐÃ HOÀN THÀNH | LƯỢT ĐỌC --- */}
            <div className="w-full max-w-xl flex justify-end mb-3.5">
              <div className={`inline-flex items-center p-1 rounded-full border shadow-2xs gap-1 max-w-full overflow-x-auto scrollbar-none ${
                isDarkMode 
                  ? 'bg-[#291b42]/95 border-purple-700/70' 
                  : 'bg-white/95 border-pink-200/90'
              }`}>
                {/* Mục 1: Mới cập nhật */}
                <button
                  type="button"
                  onClick={() => setActiveSortFilter('updated')}
                  title="Sắp xếp theo truyện có chương mới cập nhật gần đây nhất"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeSortFilter === 'updated'
                      ? isDarkMode
                        ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-xs'
                        : 'bg-gradient-to-r from-pink-400 to-purple-400 text-white shadow-xs'
                      : isDarkMode
                        ? 'text-purple-300 hover:text-purple-100 hover:bg-purple-900/40'
                        : 'text-purple-600 hover:text-purple-900 hover:bg-pink-50'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Mới cập nhật</span>
                </button>

                {/* Mục 2: Đã hoàn thành */}
                <button
                  type="button"
                  onClick={() => setActiveSortFilter('completed')}
                  title="Chỉ hiển thị các bộ truyện đã hoàn thành trọn bộ"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeSortFilter === 'completed'
                      ? isDarkMode
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-emerald-500 text-white shadow-xs'
                      : isDarkMode
                        ? 'text-purple-300 hover:text-purple-100 hover:bg-purple-900/40'
                        : 'text-purple-600 hover:text-purple-900 hover:bg-pink-50'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Đã hoàn thành</span>
                </button>

                {/* Mục 3: Lượt đọc */}
                <button
                  type="button"
                  onClick={() => setActiveSortFilter('views')}
                  title="Sắp xếp theo số lượt đọc từ cao xuống thấp"
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeSortFilter === 'views'
                      ? isDarkMode
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-xs'
                        : 'bg-gradient-to-r from-purple-400 to-indigo-400 text-white shadow-xs'
                      : isDarkMode
                        ? 'text-purple-300 hover:text-purple-100 hover:bg-purple-900/40'
                        : 'text-purple-600 hover:text-purple-900 hover:bg-pink-50'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Lượt đọc</span>
                </button>
              </div>
            </div>

            {/* --- DANH SÁCH CÁC BỘ TRUYỆN (BẤM VÀO SẼ CHUYỂN SANG TRANG GIỚI THIỆU) --- */}
            <div className="w-full flex flex-col gap-3.5">
              {filteredStories.length === 0 ? (
                <div className="w-full py-10 flex flex-col items-center justify-center text-center">
                  <div className="text-4xl mb-2 animate-bounce">🐰🔍</div>
                  <p className="text-sm font-bold text-purple-800 dark:text-purple-200 mb-1">
                    Không tìm thấy bộ truyện nào phù hợp
                  </p>
                  <p className="text-xs text-purple-400 max-w-xs mb-3">
                    Thử tìm với từ khóa khác hoặc chuyển sang thể loại "Tất cả" nhé!
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedGenre('Tất cả');
                    }}
                    className="px-4 py-1.5 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-200 rounded-full text-xs font-bold hover:bg-purple-200 transition-colors"
                  >
                    Xem tất cả truyện
                  </button>
                </div>
              ) : (
                filteredStories.map((story) => {
                  const isSaved = savedStoryIds.includes(story.id);

                  return (
                    <div
                      key={story.id}
                      onClick={() => handleOpenStory(story)}
                      className={`w-full rounded-2xl p-3.5 sm:p-4 border-2 transition-all duration-300 relative overflow-hidden group shadow-xs cursor-pointer hover:scale-[1.01] ${
                        isDarkMode
                          ? 'bg-[#25173d]/90 border-purple-700/60 hover:border-purple-500 hover:bg-[#2e1c4c]'
                          : 'bg-white/95 border-pink-200/80 hover:border-pink-300 hover:bg-[#fff7fc]'
                      }`}
                    >
                      <div className="flex gap-3.5 sm:gap-4 items-start">
                        
                        {/* Cover Image */}
                        <div className="relative shrink-0 w-20 sm:w-24 h-28 sm:h-32 rounded-xl overflow-hidden shadow-sm border border-white/50">
                          {story.coverImage ? (
                            <img 
                              src={story.coverImage} 
                              alt={story.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className={`w-full h-full bg-gradient-to-br ${story.coverGradient || 'from-purple-300 to-pink-300'} flex items-center justify-center`}>
                              <span className="text-3xl">{story.coverIcon || '📖'}</span>
                            </div>
                          )}

                          {/* Status badge at bottom of cover */}
                          <div className={`absolute bottom-0 inset-x-0 text-[9px] font-bold py-0.5 text-center text-white ${
                            story.status === 'completed' ? 'bg-emerald-600/90' : 'bg-purple-600/90'
                          }`}>
                            {story.status === 'completed' ? 'Hoàn thành' : `${story.chapters.length} Chương`}
                          </div>
                        </div>

                        {/* Story Information */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch">
                          <div>
                            {/* Genres / Tags (Đã bỏ phần đánh giá theo yêu cầu) */}
                            <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                              {story.genres.slice(0, 2).map((g) => (
                                <span
                                  key={g}
                                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                                    isDarkMode 
                                      ? 'bg-purple-900/60 text-purple-300 border-purple-700/60' 
                                      : 'bg-pink-50 text-pink-700 border-pink-200'
                                  }`}
                                >
                                  {g}
                                </span>
                              ))}

                              {story.tags && story.tags.length > 0 && (
                                <span className="text-[10px] text-purple-400 font-medium">
                                  {story.tags[0]}
                                </span>
                              )}
                            </div>

                            {/* Story Title */}
                            <h3 className="font-heading font-extrabold text-sm sm:text-base text-[#150a28] dark:text-purple-100 group-hover:text-pink-600 dark:group-hover:text-pink-300 transition-colors line-clamp-1">
                              {story.title}
                            </h3>

                            {/* Short Description */}
                            <p className="text-xs text-[#2e1c48] dark:text-purple-200 line-clamp-2 mt-1 leading-relaxed font-medium">
                              {story.description}
                            </p>
                          </div>

                          {/* Bottom Stats & Action */}
                          <div className="flex items-center justify-between mt-2 pt-2 border-t border-purple-100/60 dark:border-purple-800/40">
                            <div className="flex items-center gap-3 text-[11px] text-purple-700 dark:text-purple-300 font-medium">
                              <span className="flex items-center gap-1">
                                <Eye className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                                {story.views.toLocaleString()} lượt đọc
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5">
                              {/* Bookmark Button */}
                              <button
                                onClick={(e) => toggleSave(story.id, e)}
                                className={`p-1.5 rounded-full border transition-all ${
                                  isSaved 
                                    ? 'bg-pink-100 dark:bg-pink-900/60 border-pink-300 text-pink-700 dark:text-pink-300' 
                                    : 'bg-purple-50 dark:bg-purple-900/40 border-purple-200 dark:border-purple-800 text-purple-700 hover:text-purple-950'
                                }`}
                                title={isSaved ? 'Đã lưu' : 'Lưu truyện'}
                              >
                                <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                              </button>

                              {/* Open Intro Button */}
                              <div
                                className="px-3 py-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full text-xs font-bold shadow-2xs group-hover:scale-105 transition-all flex items-center gap-1"
                              >
                                <span>Xem truyện</span>
                                <ChevronRight className="w-3 h-3" />
                              </div>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })
              )}
            </div>

          </div>
        )}

        {/* ========================================================================= */}
        {/* VIEW 2: TRANG GIỚI THIỆU TRUYỆN (STORY DETAIL PAGE)                       */}
        {/* ========================================================================= */}
        {currentView === 'detail' && selectedStory && (
          <div className="relative z-10 flex flex-col items-center w-full pt-1 animate-fadeIn">
            
            {/* Top Bar: Quay lại menu (quay lại trang 2) & Cài đặt (Top Right) */}
            <div className="w-full flex items-center justify-between gap-3 mb-4">
              <button
                onClick={() => setCurrentView('menu')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 border cursor-pointer ${
                  isDarkMode 
                    ? 'bg-purple-950/80 border-purple-700/80 text-purple-200 hover:bg-purple-900 shadow-2xs hover:scale-105 active:scale-95' 
                    : 'bg-white border-pink-200 text-purple-900 hover:bg-pink-50 shadow-2xs hover:scale-105 active:scale-95'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Quay lại menu</span>
              </button>

              <button
                onClick={() => setIsSettingsOpen(true)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 border cursor-pointer ${
                  isDarkMode 
                    ? 'bg-purple-950/80 border-purple-700/80 text-purple-200 hover:bg-purple-900 shadow-2xs hover:scale-105 active:scale-95' 
                    : 'bg-white border-pink-200 text-purple-900 hover:bg-pink-50 shadow-2xs hover:scale-105 active:scale-95'
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Cài đặt</span>
              </button>
            </div>

            {/* --- PHẦN GIỚI THIỆU TRUYỆN (ẢNH BÌA, TÊN TRUYỆN, TAG, GIỚI THIỆU NGẮN) --- */}
            <div className="w-full flex flex-col sm:flex-row gap-4 sm:gap-5 items-center sm:items-start mb-5">
              
              {/* Ảnh bìa truyện */}
              <div className="relative shrink-0 w-32 sm:w-36 h-44 sm:h-50 rounded-2xl overflow-hidden shadow-lg border-2 border-white/60">
                {selectedStory.coverImage ? (
                  <img 
                    src={selectedStory.coverImage} 
                    alt={selectedStory.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${selectedStory.coverGradient || 'from-purple-300 to-pink-300'} flex items-center justify-center`}>
                    <span className="text-4xl">{selectedStory.coverIcon || '📖'}</span>
                  </div>
                )}
                
                {/* Badge trạng thái */}
                <div className="absolute top-2 left-2 bg-black/75 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {selectedStory.status === 'completed' ? 'Hoàn thành' : 'Đang cập nhật'}
                </div>
              </div>

              {/* Thông tin: Tên truyện, Tag truyện, Lượt đọc */}
              <div className="flex-1 text-center sm:text-left flex flex-col items-center sm:items-start">
                
                {/* Tag truyện */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 mb-2">
                  {selectedStory.genres.map((g) => (
                    <span
                      key={g}
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                        isDarkMode 
                          ? 'bg-purple-900/60 text-purple-300 border-purple-700/60' 
                          : 'bg-pink-100 text-pink-800 border-pink-200'
                      }`}
                    >
                      {g}
                    </span>
                  ))}
                  {selectedStory.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-bold text-purple-700 dark:text-purple-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Tên truyện */}
                <h1 className="font-heading font-extrabold text-lg sm:text-2xl text-[#412661] dark:text-purple-100 mb-1.5 leading-snug">
                  {selectedStory.title}
                </h1>

                {/* Lượt đọc & số chương */}
                <div className="flex items-center gap-3 text-xs text-purple-800 dark:text-purple-300 font-semibold mb-3">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                    {selectedStory.views.toLocaleString()} lượt đọc
                  </span>
                  <span>•</span>
                  <span>{selectedStory.chapters.length} Chương</span>
                </div>

                {/* --- 2 NÚT: ĐỌC TỪ ĐẦU & ĐỌC TIẾP --- */}
                <div className="flex items-center gap-2.5 w-full max-w-xs sm:max-w-none pt-1">
                  {/* Nút Đọc từ đầu */}
                  <button
                    onClick={() => handleReadFromStart(selectedStory)}
                    className="flex-1 sm:flex-none px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full text-xs sm:text-sm font-bold shadow-md hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Đọc từ đầu</span>
                  </button>

                  {/* Nút Đọc tiếp */}
                  <button
                    onClick={() => handleContinueReading(selectedStory)}
                    className={`flex-1 sm:flex-none px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold border-2 transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:scale-105 active:scale-95 ${
                      isDarkMode
                        ? 'bg-purple-900/60 border-purple-600 text-purple-200 hover:bg-purple-800'
                        : 'bg-white border-pink-300 text-purple-950 hover:bg-pink-50 shadow-2xs'
                    }`}
                  >
                    <Play className="w-4 h-4 text-pink-600 fill-pink-600" />
                    <span>Đọc tiếp (Chương {readingProgress[selectedStory.id] || 1})</span>
                  </button>
                </div>

              </div>
            </div>

            {/* --- GIỚI THIỆU NGẮN --- */}
            <div 
              className={`w-full rounded-2xl p-4 sm:p-5 border mb-5 transition-all shadow-xs ${
                isDarkMode 
                  ? 'bg-[#25173d]/90 border-purple-700/60 text-purple-200' 
                  : 'bg-white/95 border-pink-200/80 text-[#170a2a]'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-2 text-xs font-bold uppercase tracking-wider text-pink-600 dark:text-pink-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Giới thiệu ngắn</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-line text-[#8e33ff] dark:text-purple-200/90 font-reader-sans font-medium">
                {selectedStory.synopsis || selectedStory.description}
              </p>
            </div>

            {/* --- DANH SÁCH CHAPTER --- */}
            <div 
              className={`w-full rounded-2xl p-4 sm:p-5 border transition-all shadow-xs ${
                isDarkMode 
                  ? 'bg-[#25173d]/90 border-purple-700/60' 
                  : 'bg-white/95 border-pink-200/80'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-heading font-extrabold text-sm sm:text-base text-[#8a4fcf] dark:text-purple-100 flex items-center gap-2">
                  <List className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span>Danh sách chapter ({selectedStory.chapters.length})</span>
                </h3>
                <span className="text-xs text-purple-700 dark:text-purple-300 font-semibold">Chọn chương để đọc</span>
              </div>

              <div className="flex flex-col gap-2 max-h-72 overflow-y-auto pr-1">
                {selectedStory.chapters.map((chapter) => {
                  const isCurrent = (readingProgress[selectedStory.id] || 1) === chapter.chapterNumber;

                  return (
                    <div
                      key={chapter.id}
                      onClick={() => handleOpenChapter(selectedStory, chapter)}
                      className={`p-3 rounded-xl border flex items-center justify-between text-xs sm:text-sm cursor-pointer transition-all hover:scale-[1.005] ${
                        isCurrent
                          ? isDarkMode
                            ? 'bg-purple-900/80 border-pink-500 text-pink-200 font-bold'
                            : 'bg-[#f9f5fd] border-[#f3e8ff] text-[#8e33ff] font-bold shadow-2xs'
                          : isDarkMode 
                            ? 'bg-[#2b1b44] border-purple-800/60 hover:bg-[#342254] text-purple-200' 
                            : 'bg-[#f9f5fd] border-[#f3e8ff] hover:bg-[#f2e6fc] text-[#8e33ff]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0 font-medium">
                        <span className="font-extrabold text-pink-600 dark:text-pink-400 shrink-0">
                          #{chapter.chapterNumber}
                        </span>
                        <span className="truncate text-[#8e33ff] dark:text-purple-100">{chapter.title}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-[11px] text-purple-700 dark:text-purple-400 font-semibold shrink-0">
                        <span>{chapter.wordsCount} chữ</span>
                        <ChevronRight className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* ========================================================================= */}
        {/* VIEW 3: TRANG ĐỌC TRUYỆN (CHAPTER READER VIEW)                            */}
        {/* ========================================================================= */}
        {currentView === 'reader' && selectedStory && currentChapter && (
          <div className="relative z-10 flex flex-col items-center w-full pt-1 animate-fadeIn">
            
            {/* Top Bar: Quay lại menu (quay lại trang 2) & Cài đặt (Top Right) */}
            <div className="w-full flex items-center justify-between gap-3 mb-4">
              <button
                onClick={() => setCurrentView('detail')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 border cursor-pointer ${
                  isDarkMode 
                    ? 'bg-purple-950/80 border-purple-700/80 text-purple-200 hover:bg-purple-900 shadow-2xs hover:scale-105 active:scale-95' 
                    : 'bg-white border-blue-200/80 text-[#0a192f] hover:bg-slate-50 shadow-2xs hover:scale-105 active:scale-95'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Quay lại menu</span>
              </button>

              <button
                onClick={() => setIsSettingsOpen(true)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 border cursor-pointer ${
                  isDarkMode 
                    ? 'bg-purple-950/80 border-purple-700/80 text-purple-200 hover:bg-purple-900 shadow-2xs hover:scale-105 active:scale-95' 
                    : 'bg-white border-blue-200/80 text-[#0a192f] hover:bg-slate-50 shadow-2xs hover:scale-105 active:scale-95'
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Cài đặt</span>
              </button>
            </div>

            {/* Story Header in Reader */}
            <div className="w-full text-center pb-3 mb-4 border-b border-blue-100 dark:border-purple-800">
              <p className="text-xs text-[#1e3a5f] dark:text-purple-400 font-bold mb-1">
                {selectedStory.title}
              </p>
              <h2 className="font-heading font-black text-base sm:text-xl text-[#592a87] dark:text-purple-100">
                {currentChapter.title}
              </h2>
              <p className="text-[11px] text-[#1e3a5f] dark:text-purple-400 font-semibold mt-1">
                {currentChapter.wordsCount} chữ • Cập nhật: {currentChapter.publishedAt}
              </p>
            </div>

            {/* Chapter Content Box */}
            <div 
              className="w-full px-2 sm:px-4 py-2 font-reader-sans leading-relaxed whitespace-pre-line text-[#4f217e] dark:text-purple-100 select-text font-normal"
              style={{ fontSize: `${fontSize}px`, lineHeight: 1.88 }}
            >
              {currentChapter.content}
            </div>

            {/* Next / Previous Chapter Controls */}
            <div className="w-full flex items-center justify-between pt-6 mt-6 border-t border-blue-100 dark:border-purple-800">
              {(() => {
                const currentIndex = selectedStory.chapters.findIndex(c => c.id === currentChapter.id);
                const prevChap = selectedStory.chapters[currentIndex - 1];
                const nextChap = selectedStory.chapters[currentIndex + 1];

                return (
                  <>
                    <button
                      disabled={!prevChap}
                      onClick={() => prevChap && handleOpenChapter(selectedStory, prevChap)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                        prevChap 
                          ? 'bg-blue-50 dark:bg-purple-900/80 border-blue-200 dark:border-purple-700 text-[#2f66c4] dark:text-purple-200 hover:bg-blue-100 cursor-pointer' 
                          : 'opacity-40 cursor-not-allowed border-transparent text-gray-400'
                      }`}
                    >
                      ← Chương trước
                    </button>

                    <button
                      onClick={() => setCurrentView('detail')}
                      className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#e1c3ff] dark:bg-purple-950 text-[#942b63] dark:text-pink-300 border border-purple-200 dark:border-purple-800 hover:scale-105 transition-transform cursor-pointer"
                    >
                      Mục lục chapter
                    </button>

                    <button
                      disabled={!nextChap}
                      onClick={() => nextChap && handleOpenChapter(selectedStory, nextChap)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                        nextChap 
                          ? 'bg-blue-50 dark:bg-purple-900/80 border-blue-200 dark:border-purple-700 text-[#3a75be] dark:text-purple-200 hover:bg-blue-100 cursor-pointer shadow-xs' 
                          : 'opacity-40 cursor-not-allowed border-transparent text-gray-400'
                      }`}
                    >
                      Chương sau →
                    </button>
                  </>
                );
              })()}
            </div>

          </div>
        )}

      </div>

      {/* Settings Modal (Cài đặt hiển thị cỡ chữ & Theme) */}
      {isSettingsOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className={`p-6 rounded-3xl w-full max-w-sm relative shadow-xl ${isDarkMode ? 'bg-gray-800 text-white border border-gray-700' : 'bg-white text-purple-900'}`}>
             <button onClick={() => setIsSettingsOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-pink-500 transition-colors cursor-pointer"><X className="w-5 h-5" /></button>
             <h2 className="text-xl font-bold mb-6 font-heading">Cài đặt hiển thị</h2>
             
             {/* Font Size Settings */}
             <div className="mb-6">
                <label className="block text-sm font-bold mb-3 opacity-80">Cỡ chữ (Font Size)</label>
                <div className="flex items-center gap-4 bg-black/5 p-2 rounded-2xl justify-between">
                   <button 
                     onClick={() => setFontSize(Math.max(12, fontSize - 1))} 
                     className={`w-10 h-10 flex items-center justify-center rounded-xl shadow-xs hover:text-pink-500 font-bold transition-colors cursor-pointer ${isDarkMode ? 'bg-gray-700' : 'bg-white'}`}
                   >A-</button>
                   <span className="font-medium text-lg">{fontSize}px</span>
                   <button 
                     onClick={() => setFontSize(Math.min(24, fontSize + 1))} 
                     className={`w-10 h-10 flex items-center justify-center rounded-xl shadow-xs hover:text-pink-500 font-bold transition-colors cursor-pointer ${isDarkMode ? 'bg-gray-700' : 'bg-white'}`}
                   >A+</button>
                </div>
             </div>

             {/* Dark Mode Settings */}
             <div>
                <label className="block text-sm font-bold mb-3 opacity-80">Chế độ nền (Theme)</label>
                <div className="flex gap-3">
                   <button 
                     onClick={() => setIsDarkMode(false)} 
                     className={`flex-1 py-2.5 rounded-xl flex items-center justify-center gap-2 font-bold transition-colors cursor-pointer ${!isDarkMode ? 'bg-pink-400 text-white shadow-md shadow-pink-200' : 'bg-black/5 hover:bg-black/10'}`}
                   >
                     <Sun className="w-4.5 h-4.5"/> Sáng
                   </button>
                   <button 
                     onClick={() => setIsDarkMode(true)} 
                     className={`flex-1 py-2.5 rounded-xl flex items-center justify-center gap-2 font-bold transition-colors cursor-pointer ${isDarkMode ? 'bg-indigo-500 text-white shadow-md shadow-indigo-900' : 'bg-black/5 hover:bg-black/10 text-gray-600'}`}
                   >
                     <Moon className="w-4.5 h-4.5"/> Tối
                   </button>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};
