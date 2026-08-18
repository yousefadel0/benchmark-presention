import { sound } from '../audio/soundFX.js';

export function renderTechnicalKnowledgeSection(container, { lang = 'en', onOpenTestById }) {
  const isArabic = lang === 'ar';

  const topics = [
    {
      testId: "05",
      title: { en: "Test #05: Apache Kafka Partition Rebalancing", ar: "اختبار #05: موازنة أقسام كافكا التعاونية" },
      score: "30 / 30 (100%)",
      summary: {
        en: "Cooperative Sticky Assignor mechanics, two-phase commit protocol, and eliminating global stop-the-world pauses.",
        ar: "بروتوكول الموازنة التعاونية، وتفاصيل مرحلتي التنفيذ، والتخلص من فترات التوقف الشاملة للأقسام."
      }
    },
    {
      testId: "11",
      title: { en: "Test #11: x86 vs ARM Memory Ordering & Barriers", ar: "اختبار #11: نماذج الذاكرة وحواجز التزامن في x86 و ARM" },
      score: "25 / 25 (100%)",
      summary: {
        en: "Total Store Order (TSO) vs Weak Memory, Store-Load reordering, MFENCE, DMB ISHLD/ISHST, and C++ acquire-release atomics.",
        ar: "نموذج TSO مقابل الذاكرة الضعيفة، وتعليمات MFENCE و DMB، ومطابقة دوال memory_order في C++."
      }
    },
    {
      testId: "14",
      title: { en: "Test #14: TLS 1.3 0-RTT Replay Vulnerability", ar: "اختبار #14: ثغرات إعادة الإرسال في بروتوكول TLS 1.3 0-RTT" },
      score: "20 / 20 (100%)",
      summary: {
        en: "Pre-Shared Key binders, ClientHello freshness tracking, single-use ticket databases, and HTTP idempotency restrictions.",
        ar: "مفاتيح PSK المشتركة، وتتبع صلاحية رسائل المصافحة، وتذاكر الاستخدام الفردي، وقواعد العمليات غير القابلة للتكرار."
      }
    }
  ];

  container.innerHTML = `
    <section id="section-knowledge" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 12</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'تحليل المعرفة الهندسية العميقة' : 'TECHNICAL KNOWLEDGE DEEP DIVE'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-3">
          ${isArabic ? 'المعرفة الهندسية: دقة بنسبة 100%' : 'Technical Knowledge: Flawless 100% Execution'}
        </h2>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'عندما يتعلق السؤال بهندسة النظم الموزعة، أو بروتوكولات الأمان التشفيرية، أو نماذج المعالجات منخفضة المستوى، يقدم MiniMax-M3 أداءً استثنائياً خالياً من الهلاوس.'
            : 'When tested on distributed systems, cryptographic security handshakes, and micro-architectural CPU primitives, MiniMax-M3 demonstrated enterprise-grade depth.'}
        </p>
      </div>

      <!-- 3 Topic Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        ${topics.map(t => `
          <div class="glass-panel p-6 border-emerald-500/20 bg-emerald-950/10 hover:border-emerald-500/40 transition-all flex flex-col justify-between interactive-card cursor-pointer topic-card" data-test-id="${t.testId}">
            <div>
              <div class="flex items-center justify-between text-xs font-mono mb-3">
                <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">100% Score</span>
                <span class="text-emerald-400 font-bold">${t.score}</span>
              </div>
              <h3 class="text-base font-display font-bold text-white mb-2">${t.title[lang] || t.title.en}</h3>
              <p class="text-xs text-slate-300 leading-relaxed">${t.summary[lang] || t.summary.en}</p>
            </div>

            <div class="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400 hover:text-emerald-300 transition-colors">
              <span>${isArabic ? 'عرض السؤال والرد الكامل' : 'Inspect Prompt & Response'}</span>
              <svg class="w-3.5 h-3.5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
            </div>
          </div>
        `).join('')}
      </div>

    </section>
  `;

  container.querySelectorAll('.topic-card').forEach(card => {
    card.addEventListener('click', () => {
      sound.playModalOpen();
      const testId = card.getAttribute('data-test-id');
      if (onOpenTestById) onOpenTestById(testId);
    });
  });
}
