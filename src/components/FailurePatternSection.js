import { FAILURE_PATTERNS } from '../data/benchmarkData.js';
import { sound } from '../audio/soundFX.js';

export function renderFailurePatternSection(container, { lang = 'en', onOpenTestById }) {
  const isArabic = lang === 'ar';

  container.innerHTML = `
    <section id="section-failure-patterns" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-rose-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/20">SECTION 20</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'أنماط الفشل الـ 5 المتكررة' : 'CROSS-TEST FAILURE PATTERNS'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-2">
          ${isArabic ? 'أنماط الفشل المتكررة عبر الاختبارات' : 'The 5 Recurring Failure Patterns'}
        </h2>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'لا نكتفي بسرد الاختبارات الفاشلة بشكل منفصل، بل نقوم بتجميع الأنماط الهيكلية المشتركة لتشخيص أسباب الانحراف وتصميم الحلول الهندسية المناسبة.'
            : 'Rather than listing isolated failed tests, we aggregate the 5 recurring failure archetypes to design targeted architectural guardrails.'}
        </p>
      </div>

      <!-- 5 Failure Patterns Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        ${FAILURE_PATTERNS.map((p, idx) => `
          <div class="glass-panel p-6 border-rose-500/20 bg-gradient-to-b from-rose-950/15 to-transparent flex flex-col justify-between interactive-card ${idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''}">
            
            <div>
              <div class="flex items-center justify-between text-xs font-mono mb-3">
                <span class="w-6 h-6 rounded-full bg-rose-500/20 text-rose-300 font-bold flex items-center justify-center">
                  ${p.num}
                </span>
                <span class="px-2 py-0.5 rounded bg-black/40 text-slate-300 border border-white/[0.06]">
                  ${p.testsLinked.length} ${isArabic ? 'اختبارات' : 'Tests'}
                </span>
              </div>

              <h3 class="text-base font-display font-bold text-white mb-2">${p.title[lang] || p.title.en}</h3>
              <p class="text-xs text-slate-300 leading-relaxed mb-4">${p.pattern[lang] || p.pattern.en}</p>
            </div>

            <div>
              <!-- Root Cause & Fix Box -->
              <div class="p-3 rounded-lg bg-black/50 border border-white/[0.06] text-[11px] font-mono space-y-1.5 mb-4">
                <div>
                  <span class="text-slate-500">${isArabic ? 'السبب:' : 'Root:'}</span>
                  <span class="text-slate-300">${p.rootCause[lang] || p.rootCause.en}</span>
                </div>
                <div>
                  <span class="text-emerald-400 font-bold">${isArabic ? 'الحل:' : 'Fix:'}</span>
                  <span class="text-slate-200">${p.fix[lang] || p.fix.en}</span>
                </div>
              </div>

              <!-- Linked Tests Badges -->
              <div class="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono">
                <span class="text-slate-500">${isArabic ? 'الحالات:' : 'Cases:'}</span>
                <div class="flex flex-wrap gap-1">
                  ${p.testsLinked.map(t => `
                    <button class="px-1.5 py-0.5 rounded bg-white/[0.04] hover:bg-rose-500/20 text-slate-300 hover:text-rose-200 border border-white/[0.08] transition-colors failure-test-badge" data-test-id="${t.replace('#','')}">
                      ${t}
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>

          </div>
        `).join('')}
      </div>

    </section>
  `;

  container.querySelectorAll('.failure-test-badge').forEach(badge => {
    badge.addEventListener('click', () => {
      sound.playModalOpen();
      const testId = badge.getAttribute('data-test-id');
      if (onOpenTestById) onOpenTestById(testId);
    });
  });
}
