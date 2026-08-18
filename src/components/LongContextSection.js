import { sound } from '../audio/soundFX.js';

export function renderLongContextSection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';

  const events = [
    {
      quarter: "Q1 Baseline",
      title: { en: "Initial State", ar: "الحالة الأولية" },
      status: "PASS",
      color: "emerald",
      desc: {
        en: "Extracted 8 departments with baseline headcounts (Total: 412 employees). 100% precision.",
        ar: "استخرج بيانات 8 أقسام بإجمالي 412 موظفاً بدقة 100%."
      }
    },
    {
      quarter: "Q2 Growth",
      title: { en: "Hiring Expansion", ar: "توسع التعيينات" },
      status: "PASS",
      color: "emerald",
      desc: {
        en: "+38 new engineering hires and +12 sales staff added. Correctly aggregated totals.",
        ar: "إضافة 38 مهندساً و 12 رجل مبيعات، وحساب المجاميع بنجاح."
      }
    },
    {
      quarter: "Q3 Matrix Shift",
      title: { en: "Inter-Dept Transfer", ar: "نقل داخلي بين الأقسام" },
      status: "MISSED",
      color: "rose",
      desc: {
        en: "CRITICAL DRIFT: 4 security engineers transferred to Infrastructure. Model missed this subtle 2-line event.",
        ar: "انحراف حرج: نقل 4 مهندسي أمان للبنية التحتية. أغفل النموذج هذا السطرين."
      }
    },
    {
      quarter: "Q4 Final Audit",
      title: { en: "Cascading Drift", ar: "انحراف الميزانية التراكمي" },
      status: "DRIFT",
      color: "amber",
      desc: {
        en: "Because Q3 transfer was omitted, Q4 department bonus allocations drifted by $184,000.",
        ar: "بسبب إغفال نقل الربع الثالث، حدث انحراف في ميزانية المكافآت بمقدار 184 ألف دولار."
      }
    }
  ];

  container.innerHTML = `
    <section id="section-long-context" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-amber-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">SECTION 16</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'تتبع الحالة في السياق الطويل' : 'LONG-CONTEXT STATE TRACKING'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-2">
          ${isArabic ? 'النموذج يقرأ السياق بدقة.. والتحدي يكمن في تتبع الحالات' : 'It Can Read the Context.'}
        </h2>
        <div class="text-2xl sm:text-4xl font-display font-bold text-amber-400 mb-3">
          ${isArabic ? 'التعديلات المتتالية تسبب انحرافات تراكمية' : 'The Harder Problem Is Tracking the State.'}
        </div>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'استرجاع الحقائق المفردة من الوثائق الطويلة قوي جداً، لكن العمليات المحاسبية التي تتطلب تتبع التغييرات عبر الزمن تعاني من فقدان بعض الأحداث الوسيطة.'
            : 'Retrieval and isolated calculations across long documents were strong, but multi-event state mutations introduce cascading errors when one intermediate event is overlooked.'}
        </p>
      </div>

      <!-- Comparison Cards: Test #10 vs Test #23 -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        
        <div class="glass-panel p-5 border-amber-500/20 bg-amber-950/10">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-mono font-bold text-white">Test #10: 12-Page Org Headcount Changelog</span>
            <span class="text-lg font-mono font-bold text-amber-400">70.8%</span>
          </div>
          <p class="text-xs text-slate-300 leading-relaxed">
            ${isArabic ? 'تتبع 7 من أصل 8 أقسام بدقة، لكنه أغفل حركة نقل داخلي في الربع الثالث مما أدى لتشتت الحساب المالي النهائي.' : 'Tracked 7 of 8 departments over 4 quarters, but missed 1 subtle Q3 transfer, causing downstream fiscal variance.'}
          </p>
        </div>

        <div class="glass-panel p-5 border-emerald-500/20 bg-emerald-950/10">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-mono font-bold text-white">Test #23: Multi-Year Balance Sheet Audit</span>
            <span class="text-lg font-mono font-bold text-emerald-400">82.9%</span>
          </div>
          <p class="text-xs text-slate-300 leading-relaxed">
            ${isArabic ? 'حسب الإهلاك الخطي لـ 9 أصول رأسمالية عبر 3 سنوات مالية بنجاح شبه كامل ودون أي تشتت.' : 'Accurately calculated straight-line depreciation across 9 asset tranches spanning 3 fiscal years with minimal variance.'}
          </p>
        </div>

      </div>

      <!-- Timeline Mutation Breakdown -->
      <div class="glass-panel p-6 sm:p-8 border-white/[0.08] bg-[#090b10] rounded-2xl">
        
        <div class="text-xs font-mono text-slate-400 uppercase tracking-wider mb-6 flex items-center space-x-2 rtl:space-x-reverse">
          <span class="w-2 h-2 rounded-full bg-amber-400"></span>
          <span>${isArabic ? 'المخطط الزمني لانحراف الربع الثالث (اختبار #10)' : 'Timeline Mutation Breakdown: Test #10'}</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          ${events.map((ev) => `
            <div class="p-4 rounded-xl ${
              ev.color === 'emerald' ? 'bg-emerald-950/20 border border-emerald-500/30' : 
              ev.color === 'rose' ? 'bg-rose-950/30 border border-rose-500/50 shadow-[0_0_20px_rgba(244,63,94,0.15)]' : 
              'bg-amber-950/20 border border-amber-500/30'
            } flex flex-col justify-between">
              
              <div>
                <div class="flex items-center justify-between text-xs font-mono mb-2">
                  <span class="text-slate-400">${ev.quarter}</span>
                  <span class="font-bold ${ev.color === 'emerald' ? 'text-emerald-400' : ev.color === 'rose' ? 'text-rose-400' : 'text-amber-400'}">
                    ${ev.status}
                  </span>
                </div>
                <div class="text-sm font-bold text-white mb-1.5">${ev.title[lang] || ev.title.en}</div>
                <p class="text-xs text-slate-300 leading-relaxed">${ev.desc[lang] || ev.desc.en}</p>
              </div>

            </div>
          `).join('')}
        </div>

        <div class="mt-6 p-4 rounded-xl bg-black/40 border border-white/[0.06] text-xs font-mono text-slate-400">
          🔍 <strong>${isArabic ? 'العلاج الهندسي:' : 'Systemic Fix:'}</strong>
          ${isArabic ? 'في مهام السياق الطويل الزمنية، يجب تحويل النصوص إلى قيود وسجلات مهيكلة (Ledger) قبل إجراء العمليات الحسابية.' : 'For long context tasks with temporal state, decouple document extraction from state mutation calculation using a deterministic ledger engine.'}
        </div>

      </div>

    </section>
  `;
}
