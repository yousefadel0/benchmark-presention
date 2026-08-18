import { sound } from '../audio/soundFX.js';

export function renderNavigation(container, { 
  lang = 'en', 
  viewMode = 'technical', 
  onToggleLang, 
  onToggleViewMode, 
  onOpenPresentation, 
  onOpenTestExplorer, 
  onOpenExport 
}) {
  const isMuted = sound.isMuted();
  const isArabic = lang === 'ar';

  container.innerHTML = `
    <!-- Top Scroll Progress Bar -->
    <div id="scroll-progress-bar" class="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-400 z-50 transition-all duration-75 w-0"></div>

    <!-- Header Navbar -->
    <header class="fixed top-0 left-0 w-full z-40 bg-[#06070a]/85 backdrop-blur-xl border-b border-white/[0.08] transition-all duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        <!-- Left: Logo & Benchmark Score Badge -->
        <div class="flex items-center space-x-3 rtl:space-x-reverse cursor-pointer" id="nav-logo">
          <div class="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono font-bold text-sm shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            M3
          </div>
          <div class="flex flex-col">
            <div class="flex items-center space-x-2 rtl:space-x-reverse">
              <span class="font-display font-bold text-sm tracking-tight text-white">MiniMax-M3</span>
              <span class="px-1.5 py-0.5 text-[10px] font-mono rounded bg-white/[0.06] text-slate-300 border border-white/[0.08]">
                ${isArabic ? 'تقييم يدوي' : 'Manual UI Benchmark'}
              </span>
            </div>
            <span class="text-[11px] font-mono text-emerald-400/90 font-medium">
              ${isArabic ? 'النتيجة: 74.8 / 100 (449.5 / 601)' : 'Score: 74.8 / 100 (449.5 / 601)'}
            </span>
          </div>
        </div>

        <!-- Center: Quick Jump Navigation (Desktop) -->
        <nav class="hidden xl:flex items-center space-x-1 rtl:space-x-reverse text-xs font-medium text-slate-300">
          <a href="#section-executive-summary" class="px-2.5 py-1.5 rounded-lg hover:text-white hover:bg-white/[0.05] transition-colors nav-link">
            ${isArabic ? 'الملخص' : 'Summary'}
          </a>
          <a href="#section-capabilities" class="px-2.5 py-1.5 rounded-lg hover:text-white hover:bg-white/[0.05] transition-colors nav-link">
            ${isArabic ? 'القدرات' : 'Capabilities'}
          </a>
          <a href="#section-score" class="px-2.5 py-1.5 rounded-lg hover:text-white hover:bg-white/[0.05] transition-colors nav-link">
            ${isArabic ? 'الدرجات' : 'Score 74.8'}
          </a>
          <a href="#section-strong" class="px-2.5 py-1.5 rounded-lg hover:text-white hover:bg-white/[0.05] transition-colors nav-link">
            ${isArabic ? 'التميز' : 'Strengths'}
          </a>
          <a href="#section-failure-patterns" class="px-2.5 py-1.5 rounded-lg hover:text-white hover:bg-white/[0.05] transition-colors nav-link">
            ${isArabic ? 'أنماط الفشل' : 'Failure Modes'}
          </a>
          <a href="#section-architecture" class="px-2.5 py-1.5 rounded-lg hover:text-white hover:bg-white/[0.05] transition-colors nav-link">
            ${isArabic ? 'المعمارية' : 'Architecture'}
          </a>
          <a href="#section-verdict" class="px-2.5 py-1.5 rounded-lg hover:text-white hover:bg-white/[0.05] transition-colors nav-link">
            ${isArabic ? 'التوصية' : 'Verdict'}
          </a>
          <a href="#section-test-map" class="px-2.5 py-1.5 rounded-lg hover:text-white hover:bg-white/[0.05] transition-colors nav-link">
            ${isArabic ? 'المصفوفة' : 'Matrix'}
          </a>
        </nav>

        <!-- Right: Actions, Language Switcher, View Mode, Present Mode -->
        <div class="flex items-center space-x-2 rtl:space-x-reverse">
          
          <!-- Bilingual Switcher (EN / AR) -->
          <button id="btn-lang-toggle" title="Switch Language (EN / AR)" class="flex items-center space-x-1 rtl:space-x-reverse px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white border border-white/[0.08] text-xs font-mono transition-all">
            <span class="${!isArabic ? 'text-emerald-400 font-bold' : 'text-slate-500'}">EN</span>
            <span class="text-slate-600">/</span>
            <span class="${isArabic ? 'text-emerald-400 font-bold' : 'text-slate-500'} font-arabic">عربي</span>
          </button>

          <!-- Executive vs Technical View Mode Switcher -->
          <button id="btn-viewmode-toggle" title="Toggle Executive / Technical Mode" class="hidden sm:flex items-center space-x-1 rtl:space-x-reverse px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white border border-white/[0.08] text-xs font-mono transition-all">
            <span class="w-2 h-2 rounded-full ${viewMode === 'technical' ? 'bg-cyan-400' : 'bg-amber-400'}"></span>
            <span class="capitalize">${viewMode === 'technical' ? (isArabic ? 'وضع تقني' : 'Technical') : (isArabic ? 'وضع تنفيذي' : 'Executive')}</span>
          </button>

          <!-- Sound FX Toggle -->
          <button id="btn-sound-toggle" title="Toggle UI Sound FX" class="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.08] transition-all">
            <span id="sound-icon" class="text-xs font-mono">${isMuted ? '🔇' : '🔊'}</span>
          </button>

          <!-- 25 Tests Explorer Button -->
          <button id="btn-open-explorer" class="flex items-center space-x-1.5 rtl:space-x-reverse px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-200 hover:text-white border border-white/[0.08] text-xs font-medium transition-all">
            <svg class="w-3.5 h-3.5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path>
            </svg>
            <span class="hidden sm:inline">${isArabic ? 'الـ 25 اختباراً' : 'All 25 Tests'}</span>
            <span class="sm:hidden">${isArabic ? 'الاختبارات' : 'Tests'}</span>
          </button>

          <!-- Export Report Button -->
          <button id="btn-open-export" title="Export Executive Summary" class="hidden md:flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.08] text-xs font-medium transition-all">
            <svg class="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
          </button>

          <!-- Fullscreen Presentation Mode Button -->
          <button id="btn-start-presentation" class="flex items-center space-x-1.5 rtl:space-x-reverse px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-black font-semibold text-xs transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] active:scale-95">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <span>${isArabic ? 'وضع العرض' : 'Present Deck'}</span>
            <span class="hidden lg:inline-block px-1 py-0.2 bg-black/20 text-[9px] font-mono rounded ml-1 rtl:mr-1">P</span>
          </button>
        </div>

      </div>
    </header>
  `;

  // Attach event listeners
  document.getElementById('nav-logo')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    sound.playClick();
  });

  document.getElementById('btn-lang-toggle')?.addEventListener('click', () => {
    sound.playClick();
    if (onToggleLang) onToggleLang();
  });

  document.getElementById('btn-viewmode-toggle')?.addEventListener('click', () => {
    sound.playClick();
    if (onToggleViewMode) onToggleViewMode();
  });

  document.getElementById('btn-sound-toggle')?.addEventListener('click', () => {
    const isMutedNow = sound.toggleMute();
    const iconEl = document.getElementById('sound-icon');
    if (iconEl) iconEl.textContent = isMutedNow ? '🔇' : '🔊';
  });

  document.getElementById('btn-open-explorer')?.addEventListener('click', () => {
    sound.playModalOpen();
    if (onOpenTestExplorer) onOpenTestExplorer();
  });

  document.getElementById('btn-open-export')?.addEventListener('click', () => {
    sound.playModalOpen();
    if (onOpenExport) onOpenExport();
  });

  document.getElementById('btn-start-presentation')?.addEventListener('click', () => {
    sound.playSuccess();
    if (onOpenPresentation) onOpenPresentation();
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      sound.playClick();
    });
  });

  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const bar = document.getElementById('scroll-progress-bar');
    if (bar) bar.style.width = scrolled + '%';
  });
}
