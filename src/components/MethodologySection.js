import { sound } from '../audio/soundFX.js';

export function renderMethodologySection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';

  const principles = [
    {
      title: { en: "Direct UI Execution", ar: "تنفيذ مباشر عبر واجهة النموذج" },
      desc: { en: "Every test was executed strictly through the official MiniMax-M3 web UI without hidden system prompt tampering.", ar: "تم إجراء جميع الاختبارات عبر الواجهة الرسمية دون أي تعديل خفي في رسائل النظام." }
    },
    {
      title: { en: "Identical Environment", ar: "بيئة تشغيل موحدة ونظيفة" },
      desc: { en: "Controlled session parameters, default sampling temperatures, and clean context for every single test.", ar: "جلسات مستقلة ونظيفة مع معايير حرارة وتوليد افتراضية موحدة." }
    },
    {
      title: { en: "Exact Prompt Copy", ar: "نسخ السؤال بالنص الحرفي" },
      desc: { en: "Prompts were copied verbatim without real-time re-prompting, conversational nudges, or human hints.", ar: "نسخ الأسئلة حرفياً دون أي تلميحات بشرية أو توجيهات إضافية أثناء التوليد." }
    },
    {
      title: { en: "Evaluated As Produced", ar: "تقييم المخرج الفعلي كما صدر" },
      desc: { en: "First-shot outputs were captured in full and scored directly against predefined quantitative rubrics.", ar: "تم توثيق الرد الأول بالكامل وتقييمه وفق جدول درجات محدد مسبقاً." }
    },
    {
      title: { en: "No Answer Correction", ar: "منع أي تعديل بشري على الردود" },
      desc: { en: "No human editing, manual truncation, cherry-picking, or post-hoc formatting allowances.", ar: "لا يسمح بأي تعديل يدوي أو قص للردود أو اختيار متحيز للإجابات." }
    },
    {
      title: { en: "Zero Hidden Assistance", ar: "انعدام أي مساعدة خارجية مخفية" },
      desc: { en: "No external calculator, search engine plugin, or programmatic validator was provided during the model run.", ar: "لم يتم تزويد النموذج بآلات حاسبة خارجية أو أدوات بحث أثناء الاختبار." }
    },
    {
      title: { en: "Explicit Scoring Rubrics", ar: "معايير تقييم كمية محددة" },
      desc: { en: "Each test featured explicit point allocations across correctness, constraints, and structure.", ar: "توزيع دقيق للدرجات على الصحة المنطقية، والالتزام بالقيود، وهيكل الإجابة." }
    }
  ];

  container.innerHTML = `
    <section id="section-methodology" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 06</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'المنهجية والمعايير العلمية' : 'BENCHMARK DESIGN & METHODOLOGY'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-3">
          ${isArabic ? 'منهجية التقييم المعياري اليدوي' : 'The 25 Test Cases Methodology'}
        </h2>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'تم تنفيذ جميع الاختبارات مباشرة عبر واجهة MiniMax-M3 الرسمية دون تدخل بشري لتعديل الردود أو إخفاء العيوب.'
            : 'Every single test was executed directly through the standard MiniMax-M3 web UI without custom system prompt wrappers or post-hoc human intervention.'}
        </p>
      </div>

      <!-- 7 Principles Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        ${principles.map((p, i) => `
          <div class="glass-panel p-5 interactive-card flex flex-col justify-between ${i === 0 ? 'sm:col-span-2 lg:col-span-1 bg-emerald-950/20 border-emerald-500/30' : ''}">
            <div>
              <div class="flex items-center space-x-2 rtl:space-x-reverse mb-2">
                <span class="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-xs flex items-center justify-center font-bold">
                  ${i + 1}
                </span>
                <div class="text-xs font-display font-bold text-white">${p.title[lang] || p.title.en}</div>
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">${p.desc[lang] || p.desc.en}</p>
            </div>
          </div>
        `).join('')}
      </div>

    </section>
  `;
}
