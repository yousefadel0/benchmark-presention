import { sound } from '../audio/soundFX.js';

export function renderScoringSystemSection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';

  const pointCategories = [
    { name: { en: "Technical Knowledge", ar: "المعرفة التقنية" }, points: "75 / 75", pct: "100%", count: "3 tests", color: "text-emerald-400" },
    { name: { en: "Structured Output (JSON)", ar: "المخرجات المهيكلة" }, points: "20 / 20", pct: "100%", count: "2 tests", color: "text-emerald-400" },
    { name: { en: "Set & Invariant Reasoning", ar: "منطق المجموعات والثبات" }, points: "125 / 125", pct: "100%", count: "2 tests", color: "text-emerald-400" },
    { name: { en: "Coding & Concurrency", ar: "البرمجة والتزامن" }, points: "94 / 115", pct: "81.7%", count: "4 tests", color: "text-emerald-400" },
    { name: { en: "Arabic Dialect & Extraction", ar: "اللغة العربية واستخراج البنود" }, points: "86.4 / 117", pct: "73.8%", count: "5 tests", color: "text-amber-400" },
    { name: { en: "Long Context State Tracking", ar: "تتبع الحالة في السياق الطويل" }, points: "46 / 59", pct: "78.0%", count: "2 tests", color: "text-amber-400" },
    { name: { en: "Complex Multi-Step Logic", ar: "الاستدلال المنطقي المعقد" }, points: "44 / 74", pct: "59.5%", count: "2 tests", color: "text-rose-400" },
    { name: { en: "Strict Instruction Following", ar: "الالتزام بالقيود والأطوال" }, points: "49 / 92", pct: "53.3%", count: "3 tests", color: "text-rose-400" }
  ];

  container.innerHTML = `
    <section id="section-scoring-system" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 07</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'نظام الدرجات واحتساب النقاط' : 'SCORING SYSTEM & POINT TOTALS'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-3">
          ${isArabic ? 'كيف تم احتساب الدرجات بالضبط؟' : 'How the 74.8 Score Was Calculated'}
        </h2>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'النتيجة الإجمالية (74.8%) ليست رقماً عشوائياً، بل مجموع نقاط 25 اختباراً قُيِّمت بمعايير كمية دقيقة (449.5 من أصل 601 نقطة).'
            : 'The 74.8 score is the aggregate percentage across manually assigned test rubrics totaling 449.5 out of 601 possible points across all 25 test cases.'}
        </p>
      </div>

      <!-- Raw Score Formula Showcase -->
      <div class="glass-panel p-6 sm:p-8 border-emerald-500/30 bg-gradient-to-b from-emerald-950/20 to-transparent rounded-2xl mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div class="space-y-2">
          <div class="text-xs font-mono text-emerald-400 uppercase tracking-wider font-bold">
            ${isArabic ? 'معادلة الدرجة الكلية' : 'AGGREGATE FORMULA'}
          </div>
          <div class="text-xl sm:text-2xl font-display font-bold text-white">
            ${isArabic ? 'إجمالي النقاط المكتسبة / الحد الأقصى' : 'Total Rubric Points Achieved / Max Points'}
          </div>
          <p class="text-xs text-slate-300 max-w-xl">
            ${isArabic 
              ? 'كل اختبار يحتوي على معايير محددة (صحة الاستنتاج، مطابقة المخطط، الالتزام بالقيود). لا توجد أوزان مصطنعة.'
              : 'Every test defines explicit rubric criteria (correctness, constraint satisfaction, format validity). No arbitrary category scaling.'}
          </p>
        </div>

        <div class="flex items-center space-x-4 rtl:space-x-reverse font-mono text-center shrink-0">
          <div class="p-4 rounded-xl bg-black/50 border border-white/[0.08]">
            <div class="text-[10px] text-slate-400 uppercase">${isArabic ? 'النقاط المحققة' : 'RAW EARNED'}</div>
            <div class="text-3xl font-bold text-emerald-400">449.5</div>
          </div>
          <div class="text-2xl text-slate-500 font-bold">/</div>
          <div class="p-4 rounded-xl bg-black/50 border border-white/[0.08]">
            <div class="text-[10px] text-slate-400 uppercase">${isArabic ? 'الحد الأقصى' : 'MAX POSSIBLE'}</div>
            <div class="text-3xl font-bold text-slate-200">601.0</div>
          </div>
          <div class="text-2xl text-emerald-400 font-bold">=</div>
          <div class="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
            <div class="text-[10px] text-emerald-400 font-bold uppercase">${isArabic ? 'النسبة' : 'SCORE'}</div>
            <div class="text-3xl font-black text-emerald-300">74.8%</div>
          </div>
        </div>

      </div>

      <!-- Point Distribution Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        ${pointCategories.map(c => `
          <div class="glass-panel p-4 border-white/[0.06] hover:border-emerald-500/20 transition-all flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between text-xs font-mono mb-1">
                <span class="text-slate-400">${c.count}</span>
                <span class="${c.color} font-bold">${c.pct}</span>
              </div>
              <div class="text-xs font-bold text-white mb-2">${c.name[lang] || c.name.en}</div>
            </div>
            <div class="pt-2 border-t border-white/[0.06] text-[11px] font-mono text-slate-400 flex items-center justify-between">
              <span>${isArabic ? 'النقاط:' : 'Points:'}</span>
              <strong class="text-slate-200">${c.points}</strong>
            </div>
          </div>
        `).join('')}
      </div>

    </section>
  `;
}
