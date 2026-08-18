import { sound } from '../audio/soundFX.js';

export function renderScoreOverviewSection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';

  container.innerHTML = `
    <section id="section-score" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 08</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'النتيجة الإجمالية والتباين' : 'BENCHMARK SCORE OVERVIEW'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10 text-center max-w-3xl mx-auto">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-3">
          ${isArabic ? 'النتيجة الإجمالية للاختبار: 74.8 / 100' : 'Overall Benchmark Result: 74.8 / 100'}
        </h2>
        <p class="text-base text-slate-400">
          ${isArabic 
            ? 'تباين واضح: أداء خارق 100% في البيئات المهيكلة والمعرفة الصرفة، وتراجع إلى 55.7% تحت وطأة القيود المتزامنة.'
            : 'Polarized behavior: 100% mastery on structured technical tasks, dropping to 55.7% under compound constraint pressure.'}
        </p>
      </div>

      <!-- Central Radial Score Showcase -->
      <div class="glass-panel p-8 sm:p-12 mb-10 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-around gap-8 border-white/[0.1] bg-gradient-to-b from-white/[0.03] to-transparent relative overflow-hidden">
        
        <div class="absolute -right-20 -bottom-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <!-- Left: Radial Gauge Animation -->
        <div class="relative flex items-center justify-center">
          <svg class="w-56 h-56 transform -rotate-90" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="82" stroke="rgba(255,255,255,0.06)" stroke-width="12" fill="transparent" />
            <circle id="score-radial-circle" cx="100" cy="100" r="82" stroke="#10b981" stroke-width="12" stroke-linecap="round" fill="transparent" 
              stroke-dasharray="515.22" stroke-dashoffset="515.22" class="transition-all duration-1000 ease-out" />
          </svg>

          <!-- Inside Radial Text -->
          <div class="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span class="text-5xl font-display font-extrabold text-white tracking-tight font-mono" id="score-counter">0.0</span>
            <span class="text-xs font-mono text-emerald-400 font-semibold tracking-wider uppercase mt-1">/ 100 MAX</span>
            <span class="text-[10px] font-mono text-slate-400 mt-1">449.5 / 601 Pts</span>
          </div>
        </div>

        <!-- Right: Summary Metric Breakdown -->
        <div class="flex-1 space-y-4 max-w-md">
          <div class="space-y-1">
            <div class="text-xs font-mono text-emerald-400 uppercase tracking-wider font-semibold">
              ${isArabic ? 'الخلاصة الجوهرية' : 'CENTRAL VERDICT'}
            </div>
            <div class="text-xl sm:text-2xl font-display font-bold text-white leading-snug">
              ${isArabic ? 'قوة استدلالية هائلة.. وهشاشة أمام تراكم القيود.' : 'High Raw Horsepower.<br />Fragile Multi-Constraint Coherence.'}
            </div>
          </div>

          <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
            ${isArabic 
              ? 'النموذج قادر على حل أصعب المسائل في بيئات مغلقة، لكن نسبة الموثوقية تنخفض بنحو 30-40% عندما تتطلب المهمة تتبع شروط متعددة في آن واحد.'
              : 'The model demonstrates near-flawless execution in isolated domains but suffers a ~30-40% drop in reliability when tasks require tracking overlapping constraints over long reasoning chains.'}
          </p>
        </div>

      </div>

    </section>
  `;

  // Intersection Observer for Radial Animation & Count-up
  const sectionEl = document.getElementById('section-score');
  if (sectionEl) {
    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateScore();
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      observer.observe(sectionEl);
    } else {
      animateScore();
    }
  }
}

function animateScore() {
  const targetScore = 74.8;
  const circumference = 2 * Math.PI * 82; // 515.22
  const targetOffset = circumference - (circumference * (targetScore / 100));
  
  const circle = document.getElementById('score-radial-circle');
  if (circle) {
    circle.style.strokeDashoffset = targetOffset;
  }

  const counter = document.getElementById('score-counter');
  if (!counter) return;

  let current = 0;
  const duration = 1400;
  const startTime = performance.now();

  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const val = (targetScore * easeOut).toFixed(1);
    
    counter.textContent = val;

    const raf = typeof requestAnimationFrame !== 'undefined' ? requestAnimationFrame : (cb) => setTimeout(() => cb(performance.now()), 16);

    if (progress < 1) {
      raf(update);
    } else {
      counter.textContent = '74.8';
      sound.playSuccess();
    }
  }

  const raf = typeof requestAnimationFrame !== 'undefined' ? requestAnimationFrame : (cb) => setTimeout(() => cb(performance.now()), 16);
  raf(update);
}
