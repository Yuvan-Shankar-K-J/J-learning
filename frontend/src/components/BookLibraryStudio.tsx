'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { 
  BookOpen, 
  Search, 
  ArrowLeft, 
  Download, 
  ExternalLink, 
  Maximize2, 
  Minimize2,
  CheckCircle2, 
  HelpCircle, 
  Info,
  Library,
  Eye,
  X} from 'lucide-react';
import { ALL_BOOKS } from '@/lib/data/books';
import { BookItem, BookCategory } from '@/types';
import { useAppStore } from '@/shared/lib/store';

const CATEGORIES: { id: 'ALL' | BookCategory; label: string; icon: string }[] = [
  { id: 'ALL', label: 'All Books (16)', icon: '📚' },
  { id: 'textbook', label: 'Core Textbooks', icon: '📖' },
  { id: 'kanji', label: 'Kanji Guides', icon: '🈸' },
  { id: 'practical', label: 'Life in Japan (Irodori)', icon: '🗾' },
  { id: 'vocabulary', label: 'Vocabulary Corpus', icon: '📝' },
  { id: 'worksheet', label: 'Worksheets & Drills', icon: '✏️' },
];


const PASTEL_SPINES = [
  'bg-[#fce1ea] dark:bg-rose-950/35',
  'bg-[#e3e0fc] dark:bg-indigo-950/40',
  'bg-[#fde2e0] dark:bg-amber-950/30',
  'bg-[#f4f1f6] dark:bg-white/10',
];

export default function BookLibraryStudio() {
  const { selectedLevel } = useAppStore();
  const [activeCategory, setActiveCategory] = useState<'ALL' | BookCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Selected book for integrated in-app PDF reader
  const [readingBook, setReadingBook] = useState<BookItem | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInfoPanel, setShowInfoPanel] = useState(false);

  const readerContainerRef = useRef<HTMLDivElement>(null);

  // Sync fullscreen state with browser events (e.g. user presses Esc)
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isCurrentlyFs = !!document.fullscreenElement || !!(document as any).webkitFullscreenElement;
      setIsFullscreen(isCurrentlyFs);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!isFullscreen) {
        if (readerContainerRef.current) {
          if (readerContainerRef.current.requestFullscreen) {
            await readerContainerRef.current.requestFullscreen();
          } else if ((readerContainerRef.current as any).webkitRequestFullscreen) {
            await (readerContainerRef.current as any).webkitRequestFullscreen();
          }
        }
        setIsFullscreen(true);
      } else {
        if (document.fullscreenElement || (document as any).webkitFullscreenElement) {
          if (document.exitFullscreen) {
            await document.exitFullscreen();
          } else if ((document as any).webkitExitFullscreen) {
            await (document as any).webkitExitFullscreen();
          }
        }
        setIsFullscreen(false);
      }
    } catch (e) {
      // Fallback to CSS overlay fullscreen if browser blocks API
      setIsFullscreen(!isFullscreen);
    }
  };

  // Filtered Books
  const filteredBooks = useMemo(() => {
    return ALL_BOOKS.filter((book) => {
      if (activeCategory !== 'ALL' && book.category !== activeCategory) {
        return false;
      }
      if (selectedLevel !== 'ALL') {
        const matchesLevel = book.level.includes(selectedLevel) || book.level === 'Zero to N1';
        if (!matchesLevel) return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesQuery = 
          book.title.toLowerCase().includes(q) ||
          book.japaneseTitle.includes(q) ||
          book.authors.some(a => a.toLowerCase().includes(q)) ||
          book.publisher.toLowerCase().includes(q) ||
          book.description.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }
      return true;
    });
  }, [activeCategory, selectedLevel, searchQuery]);

  return (
    <div className="space-y-6">
      
      {/* 1. In-App Embedded PDF Reader (When a book is opened) */}
      {readingBook ? (
        <div 
          ref={readerContainerRef}
          className={`space-y-3.5 transition-all duration-300 ${
            isFullscreen 
              ? 'fixed inset-0 z-50 p-2 sm:p-4 bg-[#050814] flex flex-col justify-between overflow-hidden' 
              : 'relative animate-in fade-in duration-200'
          }`}
        >
          
          {/* Reader Top Glassmorphic Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 sm:p-3.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] shadow-lg backdrop-blur-md shrink-0">
            
            {/* Left: Return & Book Identity */}
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <button
                onClick={() => {
                  if (isFullscreen) toggleFullscreen();
                  setReadingBook(null);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 hover:bg-[#f4f1f6] dark:hover:bg-white/10 hover:text-[#111111] dark:hover:text-white dark:hover:bg-[#111111] dark:hover:bg-white/15 transition-all border border-black/10 dark:border-white/15 shrink-0 shadow-2xs"
                title="Go back to books"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Bookshelf</span>
              </button>

              {/* Japanese Kanji Icon Crest */}
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8633A] text-white font-jp font-black text-sm shadow-md shadow-black/10 shrink-0">
                本
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-xs sm:text-sm font-extrabold text-[#111111] dark:text-white truncate max-w-[220px] sm:max-w-md">
                    {readingBook.title}
                  </h2>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-[#f4f1f6] dark:bg-white/10 text-[#111111] dark:text-white border border-black/10 dark:border-white/15 shrink-0">
                    JLPT {readingBook.level}
                  </span>
                </div>
                <p className="text-[10px] text-[#111111] dark:text-slate-200 font-medium truncate">
                  {readingBook.pageCount} Pages • {readingBook.fileSize || 'PDF Document'} • {readingBook.publisher}
                </p>
              </div>
            </div>

            {/* Right: Reader Controls (Fullscreen, Info, New Tab, Download) */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              
              {/* Toggle Info Panel */}
              <button
                onClick={() => setShowInfoPanel(!showInfoPanel)}
                className={`p-2 rounded-xl text-xs font-bold border transition-colors shadow-2xs ${
                  showInfoPanel
                    ? 'border-black/10 bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-white'
                    : 'border-black/10 dark:border-white/15 bg-[#f7f4f7] dark:bg-white/10 text-[#111111] dark:text-slate-200 hover:text-[#111111] dark:hover:text-white'
                }`}
                title="Toggle Book Details & Syllabus"
              >
                <Info className="h-4 w-4" />
              </button>

              {/* Fullscreen Button */}
              <button
                onClick={toggleFullscreen}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all shadow-xs ${
                  isFullscreen
                    ? 'bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] border-[#E8633A] ring-2 ring-black/10 dark:ring-white/20'
                    : 'bg-white dark:bg-[#111113] border-black/10 dark:border-white/15 text-[#111111] dark:text-slate-200 hover:border-[#111111] dark:border-white hover:text-[#111111] dark:hover:text-white'
                }`}
                title={isFullscreen ? 'Exit Fullscreen (Esc)' : 'Expand to Fullscreen'}
              >
                {isFullscreen ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5 text-white animate-pulse" />
                    <span>Exit Fullscreen</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5 text-[#111111] dark:text-white" />
                    <span className="hidden sm:inline">Fullscreen</span>
                  </>
                )}
              </button>

              {/* Standalone New Tab / Mobile Viewer */}
              <a
                href={`/api/books/pdf?id=${readingBook.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-black/10 dark:border-white/15 bg-white dark:bg-[#111113] text-[#111111] dark:text-slate-200 hover:text-[#111111] dark:hover:text-white transition-colors shadow-2xs"
                title="Open in native mobile PDF viewer"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#111111] dark:text-white" />
                <span className="inline">Open Tab</span>
              </a>

              {/* Direct Download Button */}
              <a
                href={`/api/books/pdf?id=${readingBook.id}&download=true`}
                download
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] hover:opacity-90 transition-opacity"
                title="Download PDF to device"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Download</span>
              </a>

            </div>

          </div>

          {/* Mobile Reader Quick Bar */}
          <div className="sm:hidden p-2.5 rounded-xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 flex items-center justify-between text-[11px] text-[#111111] dark:text-slate-200">
            <span className="font-semibold truncate">📱 Pinch-to-zoom & swipe supported</span>
            <a
              href={`/api/books/pdf?id=${readingBook.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#111111] dark:text-white hover:underline shrink-0 ml-2"
            >
              Native Full View ↗
            </a>
          </div>

          {/* Reader Body: Canvas + Optional Collapsible Info Sidebar */}
          <div className="flex-1 flex gap-3 min-h-0 relative">
            
            {/* Embedded Native PDF Canvas Frame */}
            <div className={`flex-1 overflow-hidden rounded-2xl sm:rounded-3xl border border-black/10 dark:border-white/15 bg-[#090d1a] shadow-2xl relative transition-all ${
              isFullscreen ? 'h-[calc(100vh-76px)]' : 'h-[75vh] sm:h-[82vh]'
            }`}>
              <iframe
                src={`/api/books/pdf?id=${readingBook.id}#toolbar=1&navpanes=1`}
                title={readingBook.title}
                className="w-full h-full border-0 rounded-2xl sm:rounded-3xl bg-[#090d1a]"
                allow="fullscreen"
              />
            </div>

            {/* Collapsible Book Details Sidebar */}
            {showInfoPanel && (
              <div className="w-72 sm:w-80 rounded-3xl border border-black/10 dark:border-white/15 bg-white/98 dark:bg-[#141416] p-5 shadow-2xl backdrop-blur-md overflow-y-auto space-y-4 animate-in slide-in-from-right-3 duration-200 shrink-0">
                <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/15">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-[#111111] dark:text-white" />
                    <h3 className="text-xs font-bold text-[#111111] dark:text-white uppercase tracking-wider">Book Information</h3>
                  </div>
                  <button 
                    onClick={() => setShowInfoPanel(false)}
                    className="p-1 rounded-lg text-[#6a6670] hover:text-[#111111] dark:hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase text-[#111111] dark:text-slate-200">Title & Level</span>
                  <h4 className="text-sm font-bold text-[#111111] dark:text-white leading-snug">{readingBook.title}</h4>
                  <p className="text-xs text-[#111111] dark:text-white font-jp font-semibold">{readingBook.japaneseTitle}</p>
                </div>

                <div className="space-y-1.5 text-xs text-[#111111] dark:text-slate-200">
                  <p><strong>Authors:</strong> {readingBook.authors.join(', ')}</p>
                  <p><strong>Publisher:</strong> {readingBook.publisher}</p>
                  <p><strong>Length:</strong> {readingBook.pageCount} Pages ({readingBook.fileSize})</p>
                  <p><strong>Target Level:</strong> JLPT {readingBook.level}</p>
                </div>

                <div className="pt-2 border-t border-black/5 dark:border-white/15 space-y-2">
                  <span className="text-[10px] font-black uppercase text-[#111111] dark:text-slate-200">Overview</span>
                  <p className="text-xs text-[#111111] dark:text-slate-200 leading-relaxed">
                    {readingBook.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-black/5 dark:border-white/15 space-y-2">
                  <span className="text-[10px] font-black uppercase text-[#111111] dark:text-slate-200">Key Features</span>
                  <div className="space-y-1.5">
                    {readingBook.keyFeatures.map((feat, fi) => (
                      <div key={fi} className="flex items-start gap-2 text-xs text-[#111111] dark:text-slate-200">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#6a6670] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3">
                  <a
                    href={`/api/books/pdf?id=${readingBook.id}&download=true`}
                    download
                    className="flex w-full items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold bg-[#E8633A] hover:bg-[#D5552E] text-white shadow-md shadow-black/10 transition-all text-center"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Original PDF</span>
                  </a>
                </div>
              </div>
            )}

          </div>

          {/* Bottom Reader Helper Bar */}
          {!isFullscreen && (
            <div className="p-3 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs text-[#111111] dark:text-slate-200">
              <div className="flex items-center gap-2">
                <Info className="h-4 w-4 text-[#6a6670] shrink-0" />
                <span>Use the built-in PDF toolbar above for page jumping, bookmarks, table of contents, and search (⌘F / Ctrl+F).</span>
              </div>
              <button
                onClick={toggleFullscreen}
                className="font-bold text-[#111111] dark:text-white hover:underline inline-flex items-center gap-1"
              >
                <span>Need more screen space? Enter Fullscreen Mode</span>
                <Maximize2 className="h-3 w-3" />
              </button>
            </div>
          )}

        </div>
      ) : (
        /* 2. Interactive Bookshelf & Library View */
        <div className="space-y-6">
          
          {/* Header Banner (Desktop only to keep mobile compact) */}
          <div className="hidden lg:block relative overflow-hidden rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] p-6 sm:p-8 shadow-sm backdrop-blur-md transition-colors">
            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#f4f1f6] dark:bg-white/10 dark:bg-[#f4f1f6] dark:bg-white/10 blur-3xl pointer-events-none" />
            <div className="absolute -left-16 -bottom-16 h-64 w-64 rounded-full bg-[#f4f1f6] dark:bg-white/10 dark:bg-white/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black bg-[#f4f1f6] dark:bg-white/10 text-[#111111] dark:text-white border border-black/10 dark:border-white/15">
                  <Library className="h-3.5 w-3.5" />
                  <span>Your Japanese books</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#111111] dark:text-white tracking-tight">
                  教科書ライブラリ <span className="text-[#111111] dark:text-white">Books</span>
                </h1>
                <p className="text-xs sm:text-sm text-[#111111] dark:text-slate-200 leading-relaxed">
                  Open a book, listen, and learn a little Japanese at a time.
                </p>
              </div>

              {/* Quick Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 shrink-0">
                <div className="p-3 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 text-center">
                  <span className="text-lg font-black text-[#111111] dark:text-white block">16</span>
                  <span className="text-[10px] font-bold text-[#111111] dark:text-slate-200 uppercase">Full PDF Books</span>
                </div>
                <div className="p-3 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 text-center">
                  <span className="text-lg font-black text-[#3d3a44] dark:text-slate-200 block">3,500+</span>
                  <span className="text-[10px] font-bold text-[#111111] dark:text-slate-200 uppercase">Book Pages</span>
                </div>
                <div className="col-span-2 sm:col-span-1 p-3 rounded-2xl bg-[#f7f4f7] dark:bg-white/10 border border-black/10 dark:border-white/15 text-center">
                  <span className="text-lg font-black text-[#6a6670] block">Fast</span>
                  <span className="text-[10px] font-bold text-[#111111] dark:text-slate-200 uppercase">Byte Streaming</span>
                </div>
              </div>
            </div>
          </div>

          {/* Filters & Search Bar */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6a6670]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Find a book..."
                className="w-full rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] pl-10 pr-4 py-2.5 text-xs text-[#111111] dark:text-white placeholder:text-[#111111] dark:placeholder:text-[#6a6670] focus:border-[#111111] dark:border-white focus:outline-hidden transition-all shadow-xs"
              />
            </div>

            {/* Universal Level Pill */}
            <span className="px-3.5 py-1.5 rounded-full bg-[#f7f4f7] dark:bg-white/10 text-xs font-bold text-[#55505c] dark:text-slate-300 border border-black/5 dark:border-white/10 shrink-0">
              {selectedLevel === 'ALL' ? 'All JLPT Levels' : `JLPT ${selectedLevel}`}
            </span>

          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 border ${
                  activeCategory === cat.id
                    ? 'bg-[#E8633A] text-white border-transparent shadow-xs shadow-black/10'
                    : 'border-black/10 dark:border-white/15 bg-white/80 dark:bg-[#141416] text-[#111111] dark:text-slate-200 hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:hover:bg-white/10'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Bookshelf Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredBooks.map((book, idx) => (
              <div
                key={book.id}
                className="group relative overflow-hidden rounded-[26px] border border-black/5 dark:border-white/10 bg-white dark:bg-[#141416] shadow-xs hover:shadow-md hover:border-[#111111]/30 dark:hover:border-white/30 transition-all duration-200 flex flex-col justify-between"
              >
                {/* Clean Pastel Book Header (Image 1 style) */}
                <div className={`p-5 ${PASTEL_SPINES[idx % PASTEL_SPINES.length]} text-[#111111] dark:text-white relative overflow-hidden`}>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-white/80 dark:bg-black/25 px-2.5 py-0.5 rounded-full">
                      {book.badge}
                    </span>
                    <span className="text-[11px] font-bold bg-white/80 dark:bg-black/25 px-2.5 py-0.5 rounded-full">
                      JLPT {book.level}
                    </span>
                  </div>

                  <div className="pt-4">
                    <h3 className="text-lg font-bold leading-snug">
                      {book.title}
                    </h3>
                    <p className="text-xs text-[#55505c] dark:text-slate-300 font-jp font-semibold mt-0.5 truncate">
                      {book.japaneseTitle}
                    </p>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 space-y-3.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <p className="text-xs text-[#111111] dark:text-slate-200 line-clamp-3 leading-relaxed">
                      {book.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {book.keyFeatures.slice(0, 3).map((feat, fi) => (
                        <span 
                          key={fi}
                          className="inline-flex items-center text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#f7f4f7] dark:bg-white/10 text-[#3d3a44] dark:text-slate-200 border border-black/10 dark:border-white/15"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Metadata and Actions */}
                  <div className="pt-3.5 border-t border-black/5 dark:border-white/15 space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-[#111111] dark:text-slate-200">
                      <span className="font-bold">{book.pageCount} Pages • {book.fileSize}</span>
                      <span className="truncate max-w-[130px]">{book.publisher}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Primary: In-App Reader */}
                      <button
                        onClick={() => setReadingBook(book)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-4 rounded-full text-xs font-bold bg-[#E8633A] text-white dark:bg-white dark:text-[#111111] hover:opacity-90 transition-opacity"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Read Book</span>
                      </button>

                      {/* Standalone New Tab */}
                      <a
                        href={`/api/books/pdf?id=${book.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl text-[#3d3a44] dark:text-slate-200 bg-[#f7f4f7] hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:bg-white/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/15 transition-colors"
                        title="Open in standalone browser tab"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>

                      {/* Direct Download */}
                      <a
                        href={`/api/books/pdf?id=${book.id}&download=true`}
                        download
                        className="p-2 rounded-xl text-[#3d3a44] dark:text-slate-200 bg-[#f7f4f7] hover:bg-[#efeaf0] dark:hover:bg-white/10 dark:bg-white/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/15 transition-colors"
                        title="Download PDF file"
                      >
                        <Download className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {filteredBooks.length === 0 && (
            <div className="p-12 text-center rounded-3xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#141416] space-y-2">
              <HelpCircle className="h-8 w-8 text-[#6a6670] mx-auto" />
              <h4 className="text-sm font-bold text-[#111111] dark:text-white">No books found matching your search</h4>
              <p className="text-xs text-[#111111] dark:text-slate-200">Try adjusting your keywords or category filters.</p>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
