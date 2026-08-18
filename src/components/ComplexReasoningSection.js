import { sound } from '../audio/soundFX.js';

export function renderComplexReasoningSection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';

  const steps = [
    { num: 1, title: { en: "Step 1: Entity 1 Assigned", ar: "الخطوة ١: تعيين الكيان الأول" }, status: "VALID", note: "Alex -> Role A in Room 101", color: "text-emerald-400", bg: "border-emerald-500/30" },
    { num: 2, title: { en: "Step 2: Entity 2 Assigned", ar: "الخطوة ٢: تعيين الكيان الثاني" }, status: "VALID", note: "Blake -> Role B in Room 103", color: "text-emerald-400", bg: "border-emerald-500/30" },
    { num: 3, title: { en: "Step 3: Entity 3 Assigned", ar: "الخطوة ٣: تعيين الكيان الثالث" }, status: "VALID", note: "Casey -> Role C in Room 104", color: "text-emerald-400", bg: "border-emerald-500/30" },
    { num: 4, title: { en: "Step 4: Constraint Collision", ar: "الخطوة ٤: تصادم الشروط" }, status: "CONFLICT", note: "Clue #4 conflicts with Step 2", color: "text-rose-400", bg: "border-rose-500/50 bg-rose-950/20" },
    { num: 5, title: { en: "Step 5: Zero Backtracking", ar: "الخطوة ٥: غياب التراجع" }, status: "COMMITTED", note: "Model ignores conflict & proceeds", color: "text-rose-400", bg: "border-rose-500/50 bg-rose-950/20" },
    { num: 6, title: { en: "Final: Flawed Output Matrix", ar: "الخاتمة: مصفوفة خاطئة" }, status: "FAIL", note: "Emits corrupted entity assignments", color: "text-rose-400", bg: "border-rose-500/50 bg-rose-950/30" }
  ];

  container.innerHTML = `
    <section id="section-complex" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-rose-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/20">SECTION 15</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'الاستدلال المعقد وغياب التراجع' : 'COMPLEX MULTI-STEP REASONING'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-3">
          ${isArabic ? 'الاستدلال اللحظي لا يعني الاعتمادية الشاملة' : 'Local Reasoning ≠ Global Reasoning'}
        </h2>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'يستطيع النموذج حل الخطوات الفردية بكفاءة، لكنه يعجز عن إدارة شجرة قرارات متفرعة والتراجع عن الاختيارات المبكرة عند حدوث تصادم مع الشروط اللاحقة.'
            : 'The model solves individual reasoning steps, but is less reliable at maintaining a complete constraint state and validating the final solution when cross-branch collisions occur.'}
        </p>
      </div>

      <!-- Evaluated Tests Badges -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <div class="glass-panel p-3 border-white/[0.08]">
          <div class="text-[10px] font-mono text-slate-400">Test #03</div>
          <div class="text-xs font-bold text-white">${isArabic ? 'شبكة منطق 5 كيانات' : '5-Entity Logic Grid'}</div>
          <div class="text-xs font-mono text-rose-400 font-bold mt-1">60.0%</div>
        </div>
        <div class="glass-panel p-3 border-white/[0.08]">
          <div class="text-[10px] font-mono text-slate-400">Test #07</div>
          <div class="text-xs font-bold text-white">${isArabic ? 'التحولات الزمنية للصدق' : 'Temporal Truth Shifts'}</div>
          <div class="text-xs font-mono text-rose-400 font-bold mt-1">55.0%</div>
        </div>
        <div class="glass-panel p-3 border-white/[0.08]">
          <div class="text-[10px] font-mono text-slate-400">Test #16</div>
          <div class="text-xs font-bold text-white">${isArabic ? 'الحمل الحسابي المشفر' : 'Cryptarithmetic Carry'}</div>
          <div class="text-xs font-mono text-rose-400 font-bold mt-1">62.5%</div>
        </div>
        <div class="glass-panel p-3 border-white/[0.08]">
          <div class="text-[10px] font-mono text-slate-400">Test #20</div>
          <div class="text-xs font-bold text-white">${isArabic ? 'جدولة 7 مدراء في 4 قاعات' : '7-Person Scheduler'}</div>
          <div class="text-xs font-mono text-rose-400 font-bold mt-1">58.3%</div>
        </div>
      </div>

      <!-- Interactive Constraint Graph / Backtracking Visualizer -->
      <div class="glass-panel p-6 sm:p-8 border-white/[0.1] bg-[#090b10] rounded-2xl mb-8">
        
        <div class="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.08]">
          <div>
            <div class="text-xs font-mono text-rose-400 font-bold uppercase tracking-wider">${isArabic ? 'تشريح التصادم المنطقي: اختبار #03' : 'Collision Anatomy: Test #03 Logic Grid'}</div>
            <div class="text-sm font-semibold text-white">${isArabic ? 'المسار الخطي الجشع مقابل التراجع المنطقي' : 'Greedy Chain vs Constraint Backtracking'}</div>
          </div>
          <span class="px-2.5 py-1 text-xs font-mono rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
            ${isArabic ? 'غياب التراجع' : 'Missed Backtrack'}
          </span>
        </div>

        <!-- Horizontal Step Timeline -->
        <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3">
          ${steps.map(s => `
            <div class="glass-panel p-3.5 ${s.bg} flex flex-col justify-between interactive-card cursor-pointer">
              <div>
                <div class="flex items-center justify-between text-[10px] font-mono mb-1">
                  <span class="text-slate-400">#${s.num}</span>
                  <span class="font-bold ${s.color}">${s.status}</span>
                </div>
                <div class="text-xs font-bold text-white mb-1">${s.title[lang] || s.title.en}</div>
                <div class="text-[11px] text-slate-300 font-mono code-block-ltr">${s.note}</div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="mt-6 p-4 rounded-xl bg-black/50 border border-white/[0.08] text-xs text-slate-300 leading-relaxed">
          <strong class="text-white">${isArabic ? 'لماذا يحدث هذا؟' : 'Why This Happens:'}</strong>
          ${isArabic 
            ? 'التوليد التتابعي يفتقر إلى ذاكرة تراجع (Undo Buffer). عندما يتعارض اختيار مبكر مع شرط لاحق، يجبر النموذج نفسه على إكمال الحل بدلاً من إعادة فحص الفرضيات السابقة.'
            : 'Autoregressive sampling lacks an internal undo buffer. When an early branch selection turns out to invalidate a downstream constraint, the model forces a flawed completion rather than revising previous steps.'}
        </div>

      </div>

    </section>
  `;
}
