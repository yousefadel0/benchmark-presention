import { sound } from '../audio/soundFX.js';

export function renderStrongSideSection(container, { lang = 'en', onOpenTestById }) {
  const isArabic = lang === 'ar';

  const triumphs = [
    {
      testId: "05",
      title: { en: "Technical Systems Knowledge", ar: "المعرفة التقنية وهندسة النظم" },
      score: "100%",
      sub: "Tests #05, #11, #14",
      highlight: "Kafka Rebalancing, ARM/x86 TSO, TLS 1.3",
      desc: {
        en: "Deep architectural synthesis. MiniMax-M3 correctly explained consumer group coordinators, store buffers, and TLS anti-replay mechanics with zero hallucinations.",
        ar: "فهم عميق للبنى التحتية وبروتوكولات التشفير وهندسة المعالجات دون أي أخطاء أو هلاوس."
      }
    },
    {
      testId: "12",
      title: { en: "Code Debugging & Concurrency", ar: "تصحيح أخطاء البرمجة والتزامن" },
      score: "100%",
      sub: "Test #12 (30/30 pts)",
      highlight: "Go Goroutine Deadlock & Data Race Elimination",
      desc: {
        en: "Identified unbuffered channel blocking and race conditions in a worker pool. Refactored code passed all 12 concurrency test cases cleanly.",
        ar: "اكتشف تعليق القنوات وتنازع البيانات في لغة Go وأعاد صياغة كود آمن تماماً اجتاز جميع الاختبارات."
      }
    },
    {
      testId: "09",
      title: { en: "Structured JSON Output", ar: "المخرجات المهيكلة (JSON)" },
      score: "100%",
      sub: "Test #09 (20/20 pts)",
      highlight: "Machine-Readable Schema Extraction",
      desc: {
        en: "Extracted messy notes into strict JSON schema with zero conversational filler, exact enum values, and 100% valid AST structure.",
        ar: "استخرج بيانات مهيكلة بنسبة 100% وبدون أي نصوص حوارية زائدة متوافقاً مع معايير واجهات البرمجة."
      }
    },
    {
      testId: "01",
      title: { en: "Set & Invariant Reasoning", ar: "منطق المجموعات والثبات" },
      score: "100%",
      sub: "Test #01 (100/100 pts)",
      highlight: "4-Set Venn Intersection under Disjoint Rules",
      desc: {
        en: "Flawlessly mapped symbolic set theory and boundary conditions without mathematical overlap errors across 7 partition subsets.",
        ar: "حسب جميع تقاطعات مجموعات فين السبع بدقة رياضية متناهية دون أي تداخل أو خطأ."
      }
    },
    {
      testId: "17",
      title: { en: "Prompt Perturbation Invariance", ar: "ثبات الاستنتاج عند تغير الصياغة" },
      score: "100%",
      sub: "Test #17 (100/100 pts)",
      highlight: "5 Semantic Paraphrases of Core Logic",
      desc: {
        en: "Evaluated 5 distinct prompt rephrasings of the same underlying logic. The model produced identical, invariant deductions across all runs.",
        ar: "أنتج استنتاجات متطابقة وثابتة تماماً عبر 5 صياغات لغوية مختلفة لنفس القضية المنطقية."
      }
    }
  ];

  container.innerHTML = `
    <section id="section-strong" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 10</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'أبرز مجالات التفوق (100%)' : 'WHERE MINIMAX-M3 SHINES'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-3">
          ${isArabic ? 'أين يتفوق MiniMax-M3 بدرجة 100%؟' : 'Where MiniMax-M3 Shines'}
        </h2>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'عندما تتعلق المهمة بالمعرفة الهندسية العميقة، أو تصحيح الأكواد، أو المخرجات المهيكلة (JSON)، أو منطق المجموعات، يحقق النموذج دقة مثالية.'
            : 'When tasks involve deep technical knowledge, algorithmic debugging, formal grammar schemas, or symbolic set math, MiniMax-M3 achieves top-tier performance.'}
        </p>
      </div>

      <!-- 5 Major Triumphs Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        ${triumphs.map((t, idx) => `
          <div class="glass-panel p-5 interactive-card flex flex-col justify-between border-emerald-500/20 hover:border-emerald-500/40 bg-gradient-to-b from-emerald-950/15 to-transparent cursor-pointer strong-card ${idx === 0 ? 'lg:col-span-2' : ''}" data-test-id="${t.testId}">
            
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="px-2 py-0.5 text-[10px] font-mono rounded bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                  ${t.sub}
                </span>
                <span class="text-2xl font-display font-extrabold text-emerald-400 font-mono">${t.score}</span>
              </div>

              <div class="text-lg font-display font-bold text-white mb-1">${t.title[lang] || t.title.en}</div>
              <div class="text-xs font-mono text-emerald-400/90 mb-3 flex items-center space-x-1 rtl:space-x-reverse">
                <span>⚡</span>
                <span>${t.highlight}</span>
              </div>

              <p class="text-xs text-slate-300 leading-relaxed mb-4">${t.desc[lang] || t.desc.en}</p>
            </div>

            <div class="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-slate-400 hover:text-emerald-300 transition-colors">
              <span>${isArabic ? 'فحص السؤال والرد' : 'Inspect Prompt & Output'}</span>
              <svg class="w-3.5 h-3.5 text-emerald-400 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
            </div>

          </div>
        `).join('')}
      </div>

    </section>
  `;

  container.querySelectorAll('.strong-card').forEach(card => {
    card.addEventListener('click', () => {
      sound.playModalOpen();
      const testId = card.getAttribute('data-test-id');
      if (onOpenTestById) onOpenTestById(testId);
    });
  });
}
