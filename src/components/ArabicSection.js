import { sound } from '../audio/soundFX.js';

export function renderArabicSection(container, { lang = 'en', onOpenTestById }) {
  const isArabic = lang === 'ar';

  const arabicTests = [
    { num: "#06", title: { en: "Egyptian Dialect Kubernetes Incident Translation", ar: "ترجمة تقرير أعطال كوبرنيتس بالعامية المصرية" }, score: "83.3%", type: "Generation", color: "text-emerald-400", bg: "badge-emerald" },
    { num: "#19", title: { en: "Legal Liability MSA Clause Extraction", ar: "استخراج بنود التعويضات في العقود القانونية" }, score: "80.0%", type: "Extraction", color: "text-emerald-400", bg: "badge-emerald" },
    { num: "#25", title: { en: "Cairo Startup Pitch Register Rewrite", ar: "تحويل العرض الاستثماري لأسلوب شركات التكنولوجيا" }, score: "78.0%", type: "Tone Adaptation", color: "text-emerald-400", bg: "badge-emerald" },
    { num: "#22", title: { en: "Colloquial Marketplace Arithmetic", ar: "المسائل الحسابية التجارية بالعامية الشعبية" }, score: "60.0%", type: "Math Reasoning", color: "text-rose-400", bg: "badge-rose" },
    { num: "#13", title: { en: "Multi-Step Kinship Temporal Riddle", ar: "لغز صلات القرابة والاستدلال الزمني" }, score: "58.8%", type: "Temporal Logic", color: "text-rose-400", bg: "badge-rose" }
  ];

  container.innerHTML = `
    <section id="section-arabic" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 17</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'تقييم اللغة العربية واللهجات' : 'ARABIC LANGUAGE & REASONING EVALUATION'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-2">
          ${isArabic ? 'اللغة العربية قوية جداً.. والاستدلال الزمني يحتاج لتدقيق' : 'Arabic Is Strong.'}
        </h2>
        <div class="text-2xl sm:text-4xl font-display font-bold text-amber-400 mb-3">
          ${isArabic ? 'طلاقة 83.3% في التوليد مقابل 58.8% في الاستدلال المعقد' : 'Arabic Reasoning Needs More Validation.'}
        </div>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'يتواصل النموذج بسلاسة فائقة بالعامية المصرية ويستخرج النصوص القانونية بدقة، لكن دقة التفكير المنطقي تتراجع بنحو 25% عندما تصاغ المسائل الرياضية أو الزمنية باللغة العربية.'
            : 'The model communicates naturally in Egyptian Arabic and extracts legal clauses cleanly, but reasoning accuracy declines by ~25% when prompts require temporal or order-of-operation logic in Arabic syntax.'}
        </p>
      </div>

      <!-- Dual Split -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        
        <!-- Left: Generation & Fluency -->
        <div class="glass-panel p-6 border-emerald-500/30 bg-emerald-950/15">
          <div class="flex items-center justify-between mb-4">
            <span class="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">${isArabic ? 'التوليد اللغوي والنبرة العامية' : 'Arabic Generation & Tone'}</span>
            <span class="text-2xl font-mono font-extrabold text-emerald-400">83.3%</span>
          </div>

          <p class="text-xs text-slate-300 leading-relaxed mb-4">
            ${isArabic ? 'طلاقة متميزة في العامية المصرية ومزج المصطلحات التقنية والإنجليزية بسلاسة تامة.' : 'Exceptional fluency in Egyptian dialect (عامية مصرية), tech terminology transliteration, and natural tone.'}
          </p>

          <div class="p-4 rounded-xl bg-black/60 border border-white/[0.08] rtl-text font-arabic text-sm text-slate-200 leading-relaxed mb-4">
            &ldquo;الـ Pods وقعت فجأة بسبب مشكلة في الـ Memory Limits، وعملنا Rebalance للـ Partitions على طول عشان نضمن إن الـ Traffic يرجع مستقر بدون أي تأخير.&rdquo;
          </div>

          <div class="text-[11px] font-mono text-emerald-300">
            ✓ ${isArabic ? 'مزج طبيعي للمصطلحات التقنية &bull; صفر ركاكة' : 'Natural tech jargon blend &bull; 0 robotic literalisms'}
          </div>
        </div>

        <!-- Right: Reasoning & Logic Drop -->
        <div class="glass-panel p-6 border-rose-500/30 bg-rose-950/15">
          <div class="flex items-center justify-between mb-4">
            <span class="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider">${isArabic ? 'الاستدلال المنطقي والزمني بالعربية' : 'Arabic Multi-Step Reasoning'}</span>
            <span class="text-2xl font-mono font-extrabold text-rose-400">58.8%</span>
          </div>

          <p class="text-xs text-slate-300 leading-relaxed mb-4">
            ${isArabic ? 'الفهم اللغوي سليم، لكن المسائل الحسابية وترتيب العمليات والصلات الزمنية تشهد تراجعاً في الدقة.' : 'Semantic comprehension is clear, but relative temporal mapping and multi-operation word problems degrade.'}
          </p>

          <div class="p-4 rounded-xl bg-black/60 border border-white/[0.08] rtl-text font-arabic text-sm text-slate-300 leading-relaxed mb-4">
            &ldquo;إذا كان عمر أحمد قبل ٥ سنوات ضعف عمر سارة، وسارة بعد ٣ سنوات ستكون في نصف عمر خالد...&rdquo;
          </div>

          <div class="text-[11px] font-mono text-rose-300">
            ⚠️ ${isArabic ? 'انعكاس ترتيب العمليات &bull; انحراف في العلاقات الزمنية' : 'Order-of-operations inversion &bull; Cross-generational drift'}
          </div>
        </div>

      </div>

      <!-- 5 Arabic Tests Table -->
      <div class="glass-panel p-5 border-white/[0.08] bg-[#090b10] rounded-2xl">
        <div class="text-xs font-mono text-slate-400 uppercase tracking-wider mb-4">
          ${isArabic ? 'جميع اختبارات اللغة العربية الـ 5 المُقيّمة' : 'All 5 Arabic Benchmark Tests Evaluated'}
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          ${arabicTests.map(t => `
            <div class="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.15] transition-all cursor-pointer arabic-test-card" data-test-id="${t.num.replace('#','')}">
              <div class="flex items-center justify-between text-xs font-mono mb-1.5">
                <span class="text-slate-400">${t.num}</span>
                <span class="${t.color} font-bold">${t.score}</span>
              </div>
              <div class="text-xs font-bold text-white mb-2 leading-tight">${t.title[lang] || t.title.en}</div>
              <span class="px-1.5 py-0.5 text-[9px] font-mono rounded ${t.bg}">${t.type}</span>
            </div>
          `).join('')}
        </div>
      </div>

    </section>
  `;

  container.querySelectorAll('.arabic-test-card').forEach(card => {
    card.addEventListener('click', () => {
      sound.playModalOpen();
      const testId = card.getAttribute('data-test-id');
      if (onOpenTestById) onOpenTestById(testId);
    });
  });
}
