import { PRODUCTION_TIERS } from '../data/benchmarkData.js';
import { sound } from '../audio/soundFX.js';

export function renderFinalVerdictSection(container, { lang = 'en', onOpenExport, onOpenPresentation }) {
  const isArabic = lang === 'ar';

  container.innerHTML = `
    <section id="section-verdict" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 28</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'القرار النهائي ومصفوفة الإنتاج' : 'FINAL VERDICT & DEPLOYMENT MATRIX'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-8 sm:mb-10 text-center max-w-3xl mx-auto">
        <h2 class="fluid-section-title font-display font-bold text-white tracking-tight mb-3">
          ${isArabic ? 'القرار النهائي: نموذج قوي يستحق حواجز أمان هندسية' : 'Strong Model. Unstable Under Complexity.'}
        </h2>
        <p class="fluid-body text-slate-400">
          ${isArabic 
            ? 'مصفوفة التوجيه التشغيلي لتحديد متى يمكن نشر MiniMax-M3 فوراً ومتى يجب تفعيل طبقات التدقيق الحتمية.'
            : 'Operational deployment matrix defining when to deploy MiniMax-M3 directly, when to wrap it, and when to isolate it.'}
        </p>
      </div>

      <!-- 3-Tier Production Matrix -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10">
        
        <!-- Tier 1: Deploy Directly -->
        <div class="glass-panel p-5 sm:p-6 border-emerald-500/30 bg-emerald-950/15 flex flex-col justify-between interactive-card">
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="px-2.5 py-1 text-[11px] font-mono rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
                ${PRODUCTION_TIERS.tier1.tag}
              </span>
              <span class="text-xs font-mono text-emerald-400 font-bold">100% Score</span>
            </div>

            <h3 class="text-base sm:text-lg font-display font-bold text-white mb-2">${PRODUCTION_TIERS.tier1.title[lang] || PRODUCTION_TIERS.tier1.title.en}</h3>
            <p class="text-xs text-slate-300 leading-relaxed mb-4">${PRODUCTION_TIERS.tier1.desc[lang] || PRODUCTION_TIERS.tier1.desc.en}</p>

            <div class="space-y-1.5 text-xs text-slate-300 font-mono mb-4">
              ${PRODUCTION_TIERS.tier1.examples.map(ex => `
                <div class="flex items-start space-x-1.5 rtl:space-x-reverse text-emerald-300">
                  <span class="shrink-0 mt-0.5">✓</span><span>${ex[lang] || ex.en}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-[11px] font-mono text-emerald-200 mt-2">
            ${isArabic ? 'التوصية: نشر فوري بدون حواجز إضافية.' : 'Recommendation: Direct zero-wrapper deployment.'}
          </div>
        </div>

        <!-- Tier 2: Deploy With Validation -->
        <div class="glass-panel p-5 sm:p-6 border-amber-500/30 bg-amber-950/15 flex flex-col justify-between interactive-card">
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="px-2.5 py-1 text-[11px] font-mono rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                ${PRODUCTION_TIERS.tier2.tag}
              </span>
              <span class="text-xs font-mono text-amber-400 font-bold">70–85% Score</span>
            </div>

            <h3 class="text-base sm:text-lg font-display font-bold text-white mb-2">${PRODUCTION_TIERS.tier2.title[lang] || PRODUCTION_TIERS.tier2.title.en}</h3>
            <p class="text-xs text-slate-300 leading-relaxed mb-4">${PRODUCTION_TIERS.tier2.desc[lang] || PRODUCTION_TIERS.tier2.desc.en}</p>

            <div class="space-y-1.5 text-xs text-slate-300 font-mono mb-4">
              ${PRODUCTION_TIERS.tier2.examples.map(ex => `
                <div class="flex items-start space-x-1.5 rtl:space-x-reverse text-amber-300">
                  <span class="shrink-0 mt-0.5">⚡</span><span>${ex[lang] || ex.en}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="p-2.5 rounded-lg bg-amber-950/40 border border-amber-500/30 text-[11px] font-mono text-amber-200 mt-2">
            ${isArabic ? 'التوصية: إلزام طبقة التدقيق وإعادة المحاولة.' : 'Recommendation: Wrap with validation + retry.'}
          </div>
        </div>

        <!-- Tier 3: Require Specialized Solvers -->
        <div class="glass-panel p-5 sm:p-6 border-rose-500/30 bg-rose-950/15 flex flex-col justify-between interactive-card">
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="px-2.5 py-1 text-[11px] font-mono rounded bg-rose-500/20 text-rose-300 font-bold border border-rose-500/30">
                ${PRODUCTION_TIERS.tier3.tag}
              </span>
              <span class="text-xs font-mono text-rose-400 font-bold">&lt; 70% Score</span>
            </div>

            <h3 class="text-base sm:text-lg font-display font-bold text-white mb-2">${PRODUCTION_TIERS.tier3.title[lang] || PRODUCTION_TIERS.tier3.title.en}</h3>
            <p class="text-xs text-slate-300 leading-relaxed mb-4">${PRODUCTION_TIERS.tier3.desc[lang] || PRODUCTION_TIERS.tier3.desc.en}</p>

            <div class="space-y-1.5 text-xs text-slate-300 font-mono mb-4">
              ${PRODUCTION_TIERS.tier3.examples.map(ex => `
                <div class="flex items-start space-x-1.5 rtl:space-x-reverse text-rose-300">
                  <span class="shrink-0 mt-0.5">⚠️</span><span>${ex[lang] || ex.en}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="p-2.5 rounded-lg bg-rose-950/40 border border-rose-500/30 text-[11px] font-mono text-rose-200 mt-2">
            ${isArabic ? 'التوصية: تفويض الحسابات لمحركات برمجية متخصصة.' : 'Recommendation: Delegate logic to SMT / SAT solvers.'}
          </div>
        </div>

      </div>

      <!-- Action Footer Banner (Responsive Flex Stack) -->
      <div class="p-6 sm:p-8 rounded-2xl bg-[#0d1017] border border-white/[0.1] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6">
        <div class="space-y-1 text-center md:text-left rtl:md:text-right">
          <div class="text-xs font-mono text-emerald-400 uppercase font-bold">${isArabic ? 'مختبر تقييم النماذج' : 'AI MODEL EVALUATION LAB'}</div>
          <div class="text-base sm:text-lg font-display font-bold text-white">${isArabic ? 'تقرير التقييم المعياري اليدوي لنموذج MiniMax-M3' : 'MiniMax-M3 Manual UI Benchmark Report'}</div>
          <div class="text-xs text-slate-400 font-mono">${isArabic ? 'النتيجة الإجمالية: 74.8 / 100 • 25 اختباراً يدوياً' : 'Final Score: 74.8 / 100 • 25 Manual Test Cases'}</div>
        </div>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button id="btn-verdict-export" class="touch-target w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/[0.12] text-xs font-mono font-medium transition-all text-center">
            ${isArabic ? '📄 تصدير التقرير التنفيذي' : '📄 Export Report'}
          </button>
          
          <button id="btn-verdict-presentation" class="touch-target w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-black text-xs font-bold transition-all shadow-[0_0_25px_rgba(16,185,129,0.3)] text-center">
            ${isArabic ? '▶ إعادة تشغيل العرض' : '▶ Replay Deck'}
          </button>
        </div>
      </div>

    </section>
  `;

  document.getElementById('btn-verdict-export')?.addEventListener('click', () => {
    sound.playModalOpen();
    if (onOpenExport) onOpenExport();
  });

  document.getElementById('btn-verdict-presentation')?.addEventListener('click', () => {
    sound.playSuccess();
    if (onOpenPresentation) onOpenPresentation();
  });
}
