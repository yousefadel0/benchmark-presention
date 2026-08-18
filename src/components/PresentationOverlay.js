import { PRESENTATION_SLIDES, SPEAKER_NOTES } from '../data/benchmarkData.js';
import { sound } from '../audio/soundFX.js';

export function renderPresentationOverlay(container, { lang = 'en', onClose }) {
  let currentSlideIndex = 0;
  let isAutoplay = false;
  let autoplayTimer = null;
  let showNotes = false;
  const isArabic = lang === 'ar';

  function getSlideNote(slideNum) {
    const padded = slideNum.toString().padStart(2, '0');
    if (SPEAKER_NOTES[padded]) return SPEAKER_NOTES[padded];
    return {
      say: {
        en: `In Section ${padded}, we present key benchmark findings from our 25 manual UI evaluations.`,
        ar: `في هذا القسم، نستعرض نتائج التقييم المعياري التفصيلي.`
      },
      point: {
        en: "Focus on empirical reliability under production constraints.",
        ar: "التركيز على الموثوقية التجريبية تحت وطأة القيود الإنتاجية."
      },
      tech: {
        en: "Evaluated against explicit quantitative scoring rubrics.",
        ar: "تم التقييم وفق معايير كمية محددة بدقة."
      }
    };
  }

  function updateSlide() {
    const slide = PRESENTATION_SLIDES[currentSlideIndex];
    if (!slide) return;

    // Scroll main page to matching section
    const targetSection = document.getElementById(slide.sectionId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }

    // Update overlay UI elements
    const counterEl = document.getElementById('pres-counter');
    const titleEl = document.getElementById('pres-slide-title');
    const notesContent = getSlideNote(slide.id);
    const barEl = document.getElementById('pres-progress-fill');

    if (counterEl) counterEl.textContent = `${(currentSlideIndex + 1).toString().padStart(2, '0')} / ${PRESENTATION_SLIDES.length.toString().padStart(2, '0')}`;
    if (titleEl) titleEl.textContent = slide.title[lang] || slide.title.en;
    if (barEl) barEl.style.width = `${((currentSlideIndex + 1) / PRESENTATION_SLIDES.length) * 100}%`;

    // Update speaker notes
    const sayEl = document.getElementById('pres-notes-say');
    const pointEl = document.getElementById('pres-notes-point');
    const techEl = document.getElementById('pres-notes-tech');

    if (sayEl) sayEl.textContent = notesContent.say[lang] || notesContent.say.en;
    if (pointEl) pointEl.textContent = notesContent.point[lang] || notesContent.point.en;
    if (techEl) techEl.textContent = notesContent.tech[lang] || notesContent.tech.en;
  }

  function nextSlide() {
    if (currentSlideIndex < PRESENTATION_SLIDES.length - 1) {
      currentSlideIndex++;
      sound.playSlideTransition();
      updateSlide();
    } else if (isAutoplay) {
      toggleAutoplay();
    }
  }

  function prevSlide() {
    if (currentSlideIndex > 0) {
      currentSlideIndex--;
      sound.playSlideTransition();
      updateSlide();
    }
  }

  function toggleAutoplay() {
    isAutoplay = !isAutoplay;
    const btn = document.getElementById('btn-pres-autoplay');
    if (isAutoplay) {
      if (btn) btn.textContent = isArabic ? '⏸ إيقاف' : '⏸ Pause';
      autoplayTimer = setInterval(() => {
        if (currentSlideIndex < PRESENTATION_SLIDES.length - 1) {
          nextSlide();
        } else {
          toggleAutoplay();
        }
      }, 7500);
    } else {
      if (btn) btn.textContent = isArabic ? '▶ تشغيل تلقائي' : '▶ Auto Play';
      if (autoplayTimer) clearInterval(autoplayTimer);
    }
  }

  container.innerHTML = `
    <!-- Top Progress Bar -->
    <div class="fixed top-0 left-0 w-full h-1 bg-white/[0.1] z-50">
      <div id="pres-progress-fill" class="h-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-400 transition-all duration-300 w-0"></div>
    </div>

    <!-- Floating Presentation Control Bar (Responsive Safe Area) -->
    <div class="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center space-x-1.5 sm:space-x-3 rtl:space-x-reverse px-3 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-[#090b10]/95 backdrop-blur-2xl border border-white/[0.15] shadow-[0_20px_50px_rgba(0,0,0,0.9)] max-w-[96vw] animate-slide-up">
      
      <!-- Prev Button -->
      <button id="btn-pres-prev" class="touch-target p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-white transition-all disabled:opacity-30" title="Previous Slide (← / Backspace)">
        <svg class="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7"></path></svg>
      </button>

      <!-- Slide Title & Counter -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse px-2 border-x border-white/[0.1] min-w-0">
        <div class="text-xs font-display font-bold text-white max-w-[100px] xs:max-w-[140px] sm:max-w-[200px] truncate" id="pres-slide-title">
          01 — Cover
        </div>
        <span class="text-xs font-mono font-bold text-emerald-400 shrink-0" id="pres-counter">
          01 / 29
        </span>
      </div>

      <!-- Next Button -->
      <button id="btn-pres-next" class="touch-target p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-white transition-all disabled:opacity-30" title="Next Slide (→ / Space)">
        <svg class="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"></path></svg>
      </button>

      <!-- Speaker Notes Toggle -->
      <button id="btn-pres-notes" class="touch-target px-2 sm:px-2.5 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white text-xs font-mono transition-all" title="Toggle Speaker Script (N)">
        📝 <span class="hidden xs:inline">${isArabic ? 'الملاحظات' : 'Notes'}</span>
      </button>

      <!-- Autoplay Toggle -->
      <button id="btn-pres-autoplay" class="hidden md:inline-block px-2.5 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white text-xs font-mono transition-all">
        ▶ ${isArabic ? 'تشغيل تلقائي' : 'Auto Play'}
      </button>

      <!-- Exit Button -->
      <button id="btn-pres-exit" class="touch-target p-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 transition-all" title="Exit Presentation Mode (Esc)">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
      </button>

    </div>

    <!-- Speaker Notes Responsive Sheet / Drawer -->
    <div id="pres-notes-drawer" class="fixed bottom-20 sm:bottom-auto sm:top-20 right-4 sm:right-6 rtl:right-auto rtl:left-4 sm:rtl:left-6 z-50 w-[min(380px,92vw)] p-4 sm:p-5 rounded-2xl bg-[#090b10]/98 backdrop-blur-2xl border border-emerald-500/30 shadow-2xl hidden animate-fade-in max-h-[60vh] overflow-y-auto">
      <div class="flex items-center justify-between pb-2 mb-3 border-b border-white/[0.08]">
        <span class="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
          ${isArabic ? 'دليل وملاحظات مقدم العرض' : 'PRESENTER SPEAKER SCRIPT'}
        </span>
        <button id="btn-close-notes" class="touch-target text-slate-400 hover:text-white text-lg leading-none p-1">&times;</button>
      </div>

      <div class="space-y-3 text-xs">
        <div>
          <strong class="text-cyan-400 font-mono text-[10px] uppercase block mb-1">
            ${isArabic ? 'ماذا تقول؟ (WHAT TO SAY):' : 'WHAT TO SAY:'}
          </strong>
          <p class="text-slate-200 leading-relaxed font-sans" id="pres-notes-say"></p>
        </div>

        <div class="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/30">
          <strong class="text-emerald-300 font-mono text-[10px] uppercase block mb-1">
            ${isArabic ? 'النقطة الأساسية للجمهور:' : 'KEY AUDIENCE TAKEAWAY:'}
          </strong>
          <p class="text-slate-200 font-medium" id="pres-notes-point"></p>
        </div>

        <div class="p-2.5 rounded-lg bg-black/40 border border-white/[0.06]">
          <strong class="text-slate-400 font-mono text-[10px] uppercase block mb-1">
            ${isArabic ? 'تفاصيل تقنية داعمة:' : 'TECHNICAL DETAIL:'}
          </strong>
          <p class="text-slate-300 font-mono text-[11px]" id="pres-notes-tech"></p>
        </div>
      </div>
    </div>
  `;

  // Attach button handlers
  document.getElementById('btn-pres-next')?.addEventListener('click', nextSlide);
  document.getElementById('btn-pres-prev')?.addEventListener('click', prevSlide);
  document.getElementById('btn-pres-autoplay')?.addEventListener('click', toggleAutoplay);

  document.getElementById('btn-pres-notes')?.addEventListener('click', () => {
    sound.playClick();
    showNotes = !showNotes;
    const drawer = document.getElementById('pres-notes-drawer');
    if (drawer) drawer.classList.toggle('hidden', !showNotes);
  });

  document.getElementById('btn-close-notes')?.addEventListener('click', () => {
    showNotes = false;
    document.getElementById('pres-notes-drawer')?.classList.add('hidden');
  });

  document.getElementById('btn-pres-exit')?.addEventListener('click', () => {
    sound.playClick();
    if (autoplayTimer) clearInterval(autoplayTimer);
    if (onClose) onClose();
  });

  // Global Keyboard Navigation
  const keyHandler = (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'PageUp') {
      e.preventDefault();
      prevSlide();
    } else if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
      e.preventDefault();
      if (autoplayTimer) clearInterval(autoplayTimer);
      window.removeEventListener('keydown', keyHandler);
      if (onClose) onClose();
    } else if (e.key === 'n' || e.key === 'N') {
      showNotes = !showNotes;
      document.getElementById('pres-notes-drawer')?.classList.toggle('hidden', !showNotes);
    }
  };

  window.addEventListener('keydown', keyHandler);

  // Initialize
  updateSlide();

  return {
    destroy: () => {
      if (autoplayTimer) clearInterval(autoplayTimer);
      window.removeEventListener('keydown', keyHandler);
    }
  };
}
