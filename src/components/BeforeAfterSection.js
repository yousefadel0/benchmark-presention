import { sound } from '../audio/soundFX.js';

export function renderBeforeAfterSection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';

  container.innerHTML = `
    <section id="section-before-after" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 26</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'المقارنة العلمية: قبل وبعد' : 'SCIENTIFIC RIGOR & TARGET RE-EVALUATION'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-3">
          ${isArabic ? 'المقارنة: النموذج المنفرد مقابل المنظومة المحصنة' : 'Before vs After: The Verification Path'}
        </h2>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'مقارنة منضبطة تلتزم بالأمانة العلمية: نقارن خط الأساس المُقاس (74.8) مع الهدف الهندسي المخطط دون ادعاء أرقام غير مختبرة.'
            : 'Measuring architectural improvement requires strict scientific discipline. We do not invent an unearned score; we establish the identical 25-test suite as the benchmark for system validation.'}
        </p>
      </div>

      <!-- Dual Comparison Cards -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        
        <!-- Before Card (Measured) -->
        <div class="glass-panel p-6 sm:p-8 border-slate-700 bg-black/40 rounded-2xl flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="text-xs font-mono font-bold text-slate-400 uppercase">${isArabic ? 'خط الأساس (المُقاس)' : 'Baseline (Measured)'}</span>
              <span class="px-2 py-0.5 text-[10px] font-mono rounded bg-white/[0.08] text-slate-300">25 Manual UI Tests</span>
            </div>

            <div class="text-4xl sm:text-5xl font-display font-black text-white mb-2 font-mono">
              74.8 <span class="text-lg font-normal text-slate-500">/ 100</span>
            </div>

            <div class="text-sm font-semibold text-slate-300 mb-4">MiniMax-M3 &bull; Standalone Model Only</div>

            <ul class="space-y-2 text-xs text-slate-400 mb-6">
              <li class="flex items-center space-x-2 rtl:space-x-reverse">
                <span class="text-rose-400 font-bold">✕</span>
                <span>${isArabic ? 'مسار مباشر من المستخدم إلى النموذج دون أي تدقيق' : 'Direct user -> model -> client response flow'}</span>
              </li>
              <li class="flex items-center space-x-2 rtl:space-x-reverse">
                <span class="text-rose-400 font-bold">✕</span>
                <span>${isArabic ? 'تجاوز حدود الكلمات والجمل في النصوص الإنشائية' : 'Unchecked natural-language word limit violations'}</span>
              </li>
              <li class="flex items-center space-x-2 rtl:space-x-reverse">
                <span class="text-rose-400 font-bold">✕</span>
                <span>${isArabic ? 'انعدام التراجع عند تصادم شروط الجدولة والمنطق' : 'Zero backtracking when logic grid clues collide'}</span>
              </li>
              <li class="flex items-center space-x-2 rtl:space-x-reverse">
                <span class="text-rose-400 font-bold">✕</span>
                <span>${isArabic ? 'انفصال الحسابات في المسودة عن الاستنتاج النهائي' : 'Decoupled scratchpad vs final numerical assertions'}</span>
              </li>
            </ul>
          </div>

          <div class="p-3 rounded-lg bg-white/[0.03] border border-white/[0.06] text-[11px] font-mono text-slate-400">
            ${isArabic ? 'الحالة: تقييم مكتمل &bull; النتيجة موثقة' : 'Status: Fully Benchmarked &bull; Baseline Confirmed'}
          </div>
        </div>

        <!-- After Card (Target) -->
        <div class="glass-panel p-6 sm:p-8 border-emerald-500/30 bg-emerald-950/15 rounded-2xl flex flex-col justify-between shadow-[0_0_40px_rgba(16,185,129,0.15)]">
          <div>
            <div class="flex items-center justify-between mb-4">
              <span class="text-xs font-mono font-bold text-emerald-400 uppercase">${isArabic ? 'المنظومة المحدثة (المستهدفة)' : 'Target Architecture'}</span>
              <span class="px-2 py-0.5 text-[10px] font-mono rounded bg-emerald-500/20 text-emerald-300 font-bold">Target Re-Run</span>
            </div>

            <div class="text-4xl sm:text-5xl font-display font-black text-emerald-400 mb-2 font-mono">
              ${isArabic ? 'الهدف: إعادة الاختبار' : 'Target: Re-Run'}
            </div>

            <div class="text-sm font-semibold text-white mb-4">MiniMax-M3 + Validation + Verifier + Retry + Sandbox</div>

            <ul class="space-y-2 text-xs text-slate-300 mb-6">
              <li class="flex items-center space-x-2 rtl:space-x-reverse">
                <span class="text-emerald-400 font-bold">✓</span>
                <span>${isArabic ? 'محلل المهام يفرض مخططات JSON AST المهيكلة' : 'Task Analyzer enforces structured JSON/AST schemas'}</span>
              </li>
              <li class="flex items-center space-x-2 rtl:space-x-reverse">
                <span class="text-emerald-400 font-bold">✓</span>
                <span>${isArabic ? 'عداد الكلمات الحتمي يكتشف التجاوز ويعيد المحاولة' : 'Deterministic word counter catches and retries length breaches'}</span>
              </li>
              <li class="flex items-center space-x-2 rtl:space-x-reverse">
                <span class="text-emerald-400 font-bold">✓</span>
                <span>${isArabic ? 'مدقق الحسابات يربط أرقام المسودة بالناتج النهائي' : 'Math validator binds scratchpad calculations to final claims'}</span>
              </li>
              <li class="flex items-center space-x-2 rtl:space-x-reverse">
                <span class="text-emerald-400 font-bold">✓</span>
                <span>${isArabic ? 'بيئة التشغيل تختبر الأكواد باختبارات الوحدة' : 'Automated code runner executes unit tests before emission'}</span>
              </li>
            </ul>
          </div>

          <div class="p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-[11px] font-mono text-emerald-300 font-semibold">
            ${isArabic ? 'المبدأ العلمي: يجب قياس التحسن بنفس الـ 25 اختباراً.' : 'Scientific Principle: Must be re-measured on identical 25 test cases.'}
          </div>
        </div>

      </div>

    </section>
  `;
}
