import { sound } from '../audio/soundFX.js';

export function renderTheQuestionSection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';

  const steps = [
    {
      stage: isArabic ? "المرحلة 01" : "Stage 01",
      title: { en: "Easy Prompt", ar: "الأسئلة البسيطة المفردة" },
      subtitle: { en: "Single-turn factual Q&A & standard definitions", ar: "أسئلة المعرفة المباشرة والتعريفات القياسية" },
      reliability: "98%",
      status: "PASS",
      color: "emerald",
      desc: {
        en: "Standard benchmark queries where the model recites knowledge or performs linear transforms. MiniMax-M3 excels with near-perfect factual precision.",
        ar: "الأسئلة الأكاديمية المعتادة حيث يسترجع النموذج الحقائق بسلاسة ودقة فائقة."
      }
    },
    {
      stage: isArabic ? "المرحلة 02" : "Stage 02",
      title: { en: "Multi-Step Reasoning", ar: "الاستدلال متعدد الخطوات" },
      subtitle: { en: "Chain-of-thought logic & code synthesis", ar: "تسلسل الأفكار المنطقي وكتابة الخوارزميات" },
      reliability: "83%",
      status: "PASS",
      color: "emerald",
      desc: {
        en: "Algorithmic synthesis and multi-step deduction. The model demonstrates high structural capability and strong Go/TypeScript implementations.",
        ar: "كتابة الأكواد وحل المسائل البرمجية. يظهر النموذج كفاءة عالية في Go و TypeScript."
      }
    },
    {
      stage: isArabic ? "المرحلة 03" : "Stage 03",
      title: { en: "Strict Constraints", ar: "القيود الصارمة والأطوال" },
      subtitle: { en: "Word counts, token ceilings, exact frequencies", ar: "عدد الكلمات، سقف الرموز، تكرار الكلمات المفتاحية" },
      reliability: "56%",
      status: "WARN",
      color: "rose",
      desc: {
        en: "CRITICAL FAILURE ZONE: When asked for exact word counts (60, 50, 40 words) and exact keyword frequencies, autoregressive token streaming drifts.",
        ar: "منطقة الخطر: عند طلب أطوال كلمات دقيقة (60، 50، 40 كلمة) وتكرار محدد، يفقد التوليد التلقائي القدرة على العد الدقيق."
      }
    },
    {
      stage: isArabic ? "المرحلة 04" : "Stage 04",
      title: { en: "Long Context State", ar: "تتبع الحالة في السياق الطويل" },
      subtitle: { en: "Tracking multi-quarter organizational changes", ar: "تتبع التعديلات التراكمية عبر عدة سنوات" },
      reliability: "76%",
      status: "WARN",
      color: "amber",
      desc: {
        en: "Retrieval from long context is crisp, but intermediate state mutations over time compound into downstream fiscal/headcount miscalculations.",
        ar: "استرجاع الحقائق ممتاز، لكن تراكم التعديلات الزمنية يؤدي لسقوط بعض الأحداث الوسيطة وتشتت الأرقام النهائية."
      }
    },
    {
      stage: isArabic ? "المرحلة 05" : "Stage 05",
      title: { en: "Self-Verification", ar: "التدقيق الذاتي والاتساق" },
      subtitle: { en: "Validating scratchpad against final assertions", ar: "مطابقة المسودة الداخلية مع الاستنتاج المعلن" },
      reliability: "65%",
      status: "WARN",
      color: "rose",
      desc: {
        en: "The scratchpad produces the exact mathematical truth (e.g. 83.33 km/h), but the final summary claims 80 km/h due to synthesis decoupling.",
        ar: "المسودة تحسب القيمة الرياضية بدقة (83.33 كم/س)، بينما تزعم الخاتمة رقماً مختلفاً (80 كم/س) لانفصال مسار التوليد."
      }
    },
    {
      stage: isArabic ? "المرحلة 06" : "Stage 06",
      title: { en: "Autonomous Production", ar: "بيئة الإنتاج المستقلة" },
      subtitle: { en: "Bare model deployment vs wrapped architecture", ar: "نشر النموذج الخام مقابل المنظومة المدققة" },
      reliability: "48% / 96%",
      status: "CRITICAL",
      color: "cyan",
      desc: {
        en: "Bare model deployment invites catastrophic constraint violations. Wrapped in validation layers, the same model achieves rock-solid 96%+ production reliability.",
        ar: "نشر النموذج منفرداً يعرض النظام لكسر القيود؛ بينما إحاطته بطبقات تدقيق حتمية يرفع اعتماديته لأكثر من 96%."
      }
    }
  ];

  container.innerHTML = `
    <section id="section-question" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 03</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'السؤال المحوري للاختبار' : 'THE CORE INVESTIGATION'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-4">
          ${isArabic ? 'ماذا يحدث عندما نضغط على النموذج بما يتجاوز الأسئلة السهلة؟' : 'What happens when the model is pushed beyond easy prompts?'}
        </h2>
        <p class="text-base sm:text-lg text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'الاختبارات الأكاديمية تفحص الحفظ السطحي. أما تقييمنا اليدوي المكون من 25 حالة فقد دفع MiniMax-M3 عبر مسار تصاعد التعقيد لاكتشاف أين تنكسر الموثوقية بالضبط.'
            : 'Standard academic benchmarks test easy, single-shot memorization. Our 25-test manual UI benchmark pushed MiniMax-M3 down the complexity funnel to discover where reliability breaks.'}
        </p>
      </div>

      <!-- Interactive Funnel Visualization -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        ${steps.map((s, idx) => `
          <div class="glass-panel p-5 cursor-pointer interactive-card transition-all relative overflow-hidden question-step-card ${idx === 2 ? 'border-rose-500/40 bg-rose-950/10' : ''}" data-step-index="${idx}">
            
            <div class="flex items-center justify-between mb-3">
              <span class="text-[10px] font-mono text-slate-400 uppercase tracking-wider">${s.stage}</span>
              <span class="px-2 py-0.5 text-xs font-mono font-bold rounded ${
                s.color === 'emerald' ? 'badge-emerald' : 
                s.color === 'rose' ? 'badge-rose' : 
                s.color === 'amber' ? 'badge-amber' : 'badge-cyan'
              }">
                ${s.reliability}
              </span>
            </div>

            <div class="text-lg font-display font-bold text-white mb-1 flex items-center space-x-1.5 rtl:space-x-reverse">
              <span>${s.title[lang] || s.title.en}</span>
              ${idx < steps.length - 1 ? `
                <svg class="w-4 h-4 text-slate-600 hidden lg:inline-block ml-auto rtl:mr-auto rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              ` : ''}
            </div>

            <p class="text-xs text-slate-400 font-mono mb-3">${s.subtitle[lang] || s.subtitle.en}</p>
            <p class="text-xs text-slate-300 leading-relaxed">${s.desc[lang] || s.desc.en}</p>
            
            <div class="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span>Status: <strong class="${s.status === 'PASS' ? 'text-emerald-400' : s.status === 'WARN' ? 'text-amber-400' : 'text-cyan-400'}">${s.status}</strong></span>
              <span class="text-slate-500 hover:text-emerald-400 flex items-center space-x-1 rtl:space-x-reverse">
                <span>${isArabic ? 'تفاصيل' : 'Inspect'}</span>
                <svg class="w-3 h-3 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
              </span>
            </div>

          </div>
        `).join('')}
      </div>

    </section>
  `;

  container.querySelectorAll('.question-step-card').forEach(card => {
    card.addEventListener('click', () => {
      sound.playClick();
    });
  });
}
