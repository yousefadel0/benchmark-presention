import { sound } from '../audio/soundFX.js';

export function renderWhyBenchmarkSection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';

  const reasons = [
    {
      num: "01",
      title: {
        en: "Beyond Synthetic Benchmarks",
        ar: "تجاوز الاختبارات الأكاديمية المصطنعة"
      },
      desc: {
        en: "Academic benchmarks (MMLU, GSM8K) test isolated single-turn knowledge. Real production workloads demand adherence to strict schemas, exact lengths, and multi-step state tracking.",
        ar: "الاختبارات الأكاديمية تفحص الحفظ والأسئلة المفردة. أما بيئات الإنتاج الفعلية فتتطلب الالتزام الدقيق بهياكل البيانات، والأطوال الصارمة، وتتبع الحالات عبر الزمن."
      }
    },
    {
      num: "02",
      title: {
        en: "Detecting Silent Drift",
        ar: "كشف الانحراف الصامت في الاستدلال"
      },
      desc: {
        en: "Models often sound convincing while silently violating word ceilings or making conflicting claims. Manual UI evaluation exposes exact failure points as produced.",
        ar: "كثيراً ما تبدو ردود النماذج مقنعة لكنها تخرق القيود في الخفاء. التقييم اليدوي المباشر يفضح نقاط الضعف الحقيقية دون أي تجميل."
      }
    },
    {
      num: "03",
      title: {
        en: "Engineering System Architecture",
        ar: "بناء المعمارية الهندسية المحيطة بالنموذج"
      },
      desc: {
        en: "Knowing where the model breaks allows us to build deterministic validation wrappers and retry engines, turning a 74.8% baseline into a 96%+ reliable system.",
        ar: "معرفة مواضع فشل النموذج بدقة تتيح لنا تصميم حواجز تدقيق برمجية ذكية ترفع كفاءة وموثوقية النظام من 74.8% إلى أكثر من 96%."
      }
    }
  ];

  container.innerHTML = `
    <section id="section-why-benchmark" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 04</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'سياق التقييم وأهدافه' : 'WHY BENCHMARK THE MODEL?'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-3">
          ${isArabic ? 'لماذا قمنا بهذا التقييم اليدوي المعياري؟' : 'Why Did We Benchmark MiniMax-M3?'}
        </h2>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'لفهم ما يمكن للنموذج إنجازه وما لا يمكنه ضمانه، وكيف يتصرف تحت ضغط القيود المتزامنة والمهام متعددة الخطوات.'
            : 'To understand not merely what the model can answer, but how reliably it reasons, follows constraints, codes, handles Arabic, processes long context, verifies itself, and completes complex tasks.'}
        </p>
      </div>

      <!-- 3 Reason Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        ${reasons.map(r => `
          <div class="glass-panel p-6 border-white/[0.08] hover:border-emerald-500/30 transition-all flex flex-col justify-between interactive-card">
            <div>
              <div class="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 font-mono font-bold text-xs flex items-center justify-center mb-4 border border-emerald-500/20">
                ${r.num}
              </div>
              <h3 class="text-lg font-display font-bold text-white mb-2">${r.title[lang] || r.title.en}</h3>
              <p class="text-xs text-slate-300 leading-relaxed">${r.desc[lang] || r.desc.en}</p>
            </div>
          </div>
        `).join('')}
      </div>

    </section>
  `;
}
