import { ROADMAP_STEPS } from '../data/benchmarkData.js';
import { sound } from '../audio/soundFX.js';

export function renderReBenchmarkPlanSection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';

  container.innerHTML = `
    <section id="section-rebenchmark" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-cyan-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">SECTION 27</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'خطة إعادة التقييم وخارطة الطريق' : 'RE-BENCHMARK ROADMAP'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-3">
          ${isArabic ? 'خارطة طريق التحقق وإعادة الاختبار العلمي' : 'Scientific Validation & Re-Benchmark Plan'}
        </h2>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'احتراماً للأمانة العلمية: لا ندعي أي نتيجة افتراضية بعد التعديل. يجب بناء المنظومة وإعادة تشغيل نفس الـ 25 اختباراً المعيارية لقياس نسبة التحسن الفعلي.'
            : 'Scientific integrity requires strict experimental discipline: we do not fabricate an after score. The upgraded architecture must be empirically re-tested on the identical 25 benchmark test cases.'}
        </p>
      </div>

      <!-- 4-Phase Roadmap Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        ${ROADMAP_STEPS.map((s, idx) => `
          <div class="glass-panel p-5 border-white/[0.08] hover:border-cyan-500/30 transition-all flex flex-col justify-between interactive-card">
            <div>
              <div class="flex items-center justify-between text-xs font-mono mb-3">
                <span class="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold">${s.phase}</span>
                <span class="text-slate-500">Step ${idx + 1} of 4</span>
              </div>
              <h3 class="text-sm font-display font-bold text-white mb-2">${s.title[lang] || s.title.en}</h3>
              <p class="text-xs text-slate-300 leading-relaxed">${s.desc[lang] || s.desc.en}</p>
            </div>
            
            <div class="mt-4 pt-3 border-t border-white/[0.06] text-[10px] font-mono text-slate-400">
              Status: <span class="text-cyan-400 font-bold">${idx === 0 ? (isArabic ? 'قيد التنفيذ' : 'In Progress') : (isArabic ? 'مخطط' : 'Planned')}</span>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Scientific Discipline Banner -->
      <div class="p-6 rounded-2xl bg-black/40 border border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
        <div class="space-y-1">
          <div class="text-slate-400 uppercase font-bold">${isArabic ? 'المبدأ العلمي الأساسي:' : 'SCIENTIFIC METHODOLOGY RULE:'}</div>
          <div class="text-slate-200">${isArabic ? 'يجب إعادة قياس التحسن باستخدام نفس الـ 25 اختباراً، وليس باختبارات جديدة أسهل.' : 'The improvement must be measured using the identical 25-test suite, not a new or easier test set.'}</div>
        </div>
        <div class="px-4 py-2 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 font-bold shrink-0">
          ${isArabic ? 'النتيجة اللاحقة: قيد القياس' : 'AFTER SCORE: NOT YET MEASURED'}
        </div>
      </div>

    </section>
  `;
}
