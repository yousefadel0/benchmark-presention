import { sound } from '../audio/soundFX.js';

export function renderWhatTestsTellUsSection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';

  const chain = [
    { num: "01", step: { en: "User Prompt / Task", ar: "طلب المستخدم الأساسي" }, status: "NORMAL" },
    { num: "02", step: { en: "Task Complexity Multiplies", ar: "زيادة وتصاعد تعقيد المهمة" }, status: "PRESSURE" },
    { num: "03", step: { en: "More Overlapping Constraints", ar: "تراكم وتزامن القيود المتداخلة" }, status: "PRESSURE" },
    { num: "04", step: { en: "More Intermediate State", ar: "تعدد الحالات الانتقالية والمسودات" }, status: "VULNERABILITY" },
    { num: "05", step: { en: "Higher Opportunity for Drift", ar: "تضاعف احتمالية الانحراف والسهو" }, status: "DRIFT" },
    { num: "06", step: { en: "Zero Post-Hoc Validation", ar: "غياب طبقة التدقيق والتحقق الحتمية" }, status: "RISK" },
    { num: "07", step: { en: "Silent Production Failure", ar: "مرور الخطأ إلى بيئة الإنتاج" }, status: "CRITICAL" }
  ];

  container.innerHTML = `
    <section id="section-what-tests-tell-us" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-cyan-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">SECTION 21</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'التفسير النسقي لنتائج التقييم' : 'WHAT THE TESTS ACTUALLY TELL US'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-3">
          ${isArabic ? 'كيف تتراكم الأخطاء تحت وطأة التعقيد؟' : 'Why Do Complex Workflows Drift?'}
        </h2>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'المشكلة ليست في غباء النموذج، بل في الطبيعة الاحتمالية للتوليد اللغوي (Autoregressive Sampling) عند غياب طبقة فحص حتمية تراقب الحدود.'
            : 'The benchmark reveals a predictable systemic failure curve: as constraints compound, the probability of intermediate state drift grows exponentially unless intercepted by deterministic validation.'}
        </p>
      </div>

      <!-- Progressive Vulnerability Chain Diagram -->
      <div class="glass-panel p-6 sm:p-8 border-white/[0.08] bg-[#090b10] rounded-2xl mb-8">
        <div class="text-xs font-mono text-slate-400 uppercase tracking-wider mb-6 flex items-center space-x-2 rtl:space-x-reverse">
          <span class="w-2 h-2 rounded-full bg-rose-400"></span>
          <span>${isArabic ? 'مسار تسريب الأخطاء في النماذج الخام (Unchecked LLM Pipeline)' : 'The Unchecked LLM Failure Cascade'}</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          ${chain.map((c, i) => `
            <div class="p-3.5 rounded-xl ${
              c.status === 'CRITICAL' ? 'bg-rose-950/40 border border-rose-500/60 shadow-[0_0_20px_rgba(244,63,94,0.2)]' :
              c.status === 'DRIFT' || c.status === 'RISK' ? 'bg-rose-950/20 border border-rose-500/30' :
              c.status === 'VULNERABILITY' || c.status === 'PRESSURE' ? 'bg-amber-950/20 border border-amber-500/30' :
              'bg-white/[0.03] border border-white/[0.06]'
            } flex flex-col justify-between interactive-card cursor-pointer chain-item">
              <div>
                <div class="flex items-center justify-between text-[10px] font-mono mb-1.5">
                  <span class="text-slate-500">#${c.num}</span>
                  <span class="font-bold ${
                    c.status === 'CRITICAL' ? 'text-rose-400' :
                    c.status === 'DRIFT' || c.status === 'RISK' ? 'text-rose-300' :
                    c.status === 'VULNERABILITY' || c.status === 'PRESSURE' ? 'text-amber-300' :
                    'text-emerald-400'
                  }">${c.status}</span>
                </div>
                <div class="text-xs font-bold text-white leading-snug">${c.step[lang] || c.step.en}</div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="mt-6 p-4 rounded-xl bg-black/40 border border-white/[0.08] text-xs leading-relaxed text-slate-300">
          <strong class="text-white">${isArabic ? 'الخلاصة الهندسية:' : 'Engineering Takeaway:'}</strong>
          ${isArabic 
            ? 'النماذج اللغوية ممتازة في التوليد والإبداع والاستدلال، لكنها سيئة في تتبع العدادات الرقمية الدقيقة. الحل هو تفويض العدادات والتحقق إلى كود برمجي حتمي.'
            : 'LLMs excel at synthesis, creativity, and reasoning, but are mathematically bad at counting tokens in flight. The solution is delegating deterministic verification to deterministic software layers.'}
        </div>
      </div>

    </section>
  `;

  container.querySelectorAll('.chain-item').forEach(item => {
    item.addEventListener('click', () => {
      sound.playClick();
    });
  });
}
