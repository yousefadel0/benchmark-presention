import { sound } from '../audio/soundFX.js';

export function renderCompletionReliabilitySection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';

  container.innerHTML = `
    <section id="section-completion" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-amber-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">SECTION 19</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'موثوقية الاكتمال وتغطية المتطلبات' : 'COMPLETION RELIABILITY'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-2">
          ${isArabic ? 'سقوط المتطلبات في المهام متعددة الخطوات' : 'The Partial Completion Phenomenon'}
        </h2>
        <div class="text-2xl sm:text-4xl font-display font-bold text-amber-400 mb-3">
          ${isArabic ? 'إجابة جزئية قوية.. مع إغفال بعض الشروط الفرعية' : 'Strong Starts, Incomplete Sub-Deliverables.'}
        </div>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'عندما تطلب المهمة 5 مخرجات فرعية أو معالجة 7 كيانات مختلفة، يميل النموذج لحل أول 3-4 بنود بامتياز والتوقف قبل إتمام البنود الأخيرة.'
            : 'In complex multi-requirement tasks, MiniMax-M3 frequently solves the first 70-80% of sub-prompts with excellence, but terminates before completing the final items or verifying all entity assignments.'}
        </p>
      </div>

      <!-- 2-Column Deep Dive Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        
        <!-- Left: Observed Phenomenon -->
        <div class="glass-panel p-6 sm:p-8 border-amber-500/30 bg-amber-950/10 rounded-2xl flex flex-col justify-between">
          <div>
            <div class="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider mb-4">
              ${isArabic ? 'الأعراض المرصودة في الاختبارات' : 'Observed Benchmark Symptoms'}
            </div>

            <ul class="space-y-3 text-xs text-slate-300 mb-6">
              <li class="p-3 rounded-lg bg-black/30 border border-white/[0.06]">
                <strong class="text-white block mb-1">Test #03 & #20 (${isArabic ? 'جدولة الكيانات' : 'Entity Scheduling'}):</strong>
                ${isArabic ? 'جدول أول 6 مدراء وتوقف قبل إتمام المدير السابع دون اكتشاف تعارض القاعة B.' : 'Scheduled 6 of 7 executives, leaving the 7th incomplete and creating a collision in Room B.'}
              </li>
              <li class="p-3 rounded-lg bg-black/30 border border-white/[0.06]">
                <strong class="text-white block mb-1">Test #10 (${isArabic ? 'تتبع الفصول' : 'Quarterly Log'}):</strong>
                ${isArabic ? 'استخرج 7 أقسام بنجاح وأغفل القسم الثامن في الربع الثالث.' : 'Processed 7 of 8 departments over 4 quarters, dropping 1 internal transfer in Q3.'}
              </li>
              <li class="p-3 rounded-lg bg-black/30 border border-white/[0.06]">
                <strong class="text-white block mb-1">Test #24 (${isArabic ? 'القيود الـ 5 المتزامنة' : '5 Simultaneous Constraints'}):</strong>
                ${isArabic ? 'استوفى 4 شروط وسقط في شرط طول الجمل الفردية.' : 'Satisfied 4 constraints but failed the 5th exact sentence length bound.'}
              </li>
            </ul>
          </div>

          <div class="p-3 rounded-lg bg-black/50 text-[11px] font-mono text-slate-400 border border-white/[0.08]">
            🔍 ${isArabic ? 'السبب: تشتت الانتباه اللحظي عبر مسارات التوليد الطويلة.' : 'Root Cause: Attention dilution across long generation sequences.'}
          </div>
        </div>

        <!-- Right: The Architectural Fix -->
        <div class="glass-panel p-6 sm:p-8 border-emerald-500/30 bg-emerald-950/15 rounded-2xl flex flex-col justify-between shadow-[0_0_30px_rgba(16,185,129,0.1)]">
          <div>
            <div class="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider mb-4">
              ${isArabic ? 'الحل الهندسي: مدقق الاكتمال الآلي' : 'Architectural Fix: Completion Checklist Engine'}
            </div>

            <div class="space-y-3 text-xs mb-6">
              <div class="p-3 rounded-lg bg-black/40 border border-emerald-500/20">
                <span class="text-emerald-300 font-bold font-mono block mb-1">1. Pre-Flight Requirement Decomposition</span>
                <p class="text-slate-300">${isArabic ? 'محلل المهام يفكك الطلب لمصفوفة بنود إلزامية: [Item 1, Item 2, ..., Item N].' : 'Task Analyzer splits prompt into a required checklist: [Entity 1..7, Depts 1..8].'}</p>
              </div>
              <div class="p-3 rounded-lg bg-black/40 border border-emerald-500/20">
                <span class="text-emerald-300 font-bold font-mono block mb-1">2. AST Checklist Validator</span>
                <p class="text-slate-300">${isArabic ? 'فحص آلي يتأكد من وجود كل عنصر في المخرج النهائي قبل إرجاعه للمستخدم.' : 'Algorithmic check verifies every checklist item is present in the response.'}</p>
              </div>
              <div class="p-3 rounded-lg bg-black/40 border border-emerald-500/20">
                <span class="text-emerald-300 font-bold font-mono block mb-1">3. Targeted Infill Prompting</span>
                <p class="text-slate-300">${isArabic ? 'عند نقص أي بند، يرسل طلباً مخصصاً لاستكمال النواقص فقط دون إعادة التوليد من البداية.' : 'If item #7 is missing, triggers a focused fill-in pass rather than restarting.'}</p>
              </div>
            </div>
          </div>

          <div class="p-3.5 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-xs font-mono font-semibold">
            ✓ ${isArabic ? 'يرفع نسبة اكتمال المهام المعقدة من 70% إلى 99%.' : 'Elevates multi-item completion reliability from ~70% to 99%.'}
          </div>
        </div>

      </div>

    </section>
  `;
}
