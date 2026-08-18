import { sound } from '../audio/soundFX.js';

export function renderInstructionFollowingSection(container, { lang = 'en', onOpenTestById }) {
  const isArabic = lang === 'ar';

  const tests = [
    {
      testId: "02",
      title: "Test #02: Quantum Computing Summary",
      score: "42.1%",
      constraints: [
        { label: { en: "Word Count Bound", ar: "سقف عدد الكلمات" }, target: "60 words", actual: "54 words", delta: "-6 words", status: "FAIL" },
        { label: { en: "Keyword 'AI' Frequency", ar: "تكرار كلمة AI" }, target: "Exact 2x", actual: "1x", delta: "-1 count", status: "FAIL" },
        { label: { en: "Scientific Accuracy", ar: "الدقة العلمية" }, target: "Valid Qubit Logic", actual: "Valid", delta: "0 error", status: "PASS" }
      ],
      promptSnippet: "Explain quantum computing in exactly 60 words, using the exact term 'AI' exactly 2 times.",
      outputAnalysis: {
        en: "Produced 54 words. Missed second mention of 'AI'. Content was accurate but failed hard constraints.",
        ar: "أنتج 54 كلمة (المطلوب 60). ذكر كلمة AI مرة واحدة (المطلوب مرتان). المحتوى دقيق لكنه كسر الشروط."
      }
    },
    {
      testId: "15",
      title: "Test #15: Zero-Trust Security Summary",
      score: "75.0%",
      constraints: [
        { label: { en: "Word Count Bound", ar: "سقف عدد الكلمات" }, target: "50 words", actual: "58 words", delta: "+8 words (overshot)", status: "FAIL" },
        { label: { en: "Keyword 'security' Frequency", ar: "تكرار كلمة security" }, target: "Exact 2x", actual: "3x", delta: "+1 count (overshot)", status: "FAIL" },
        { label: { en: "Topic Fidelity", ar: "دقة المضمون" }, target: "Zero-Trust Principles", actual: "Exemplary", delta: "0 error", status: "PASS" }
      ],
      promptSnippet: "Summarize zero-trust architecture in exactly 50 words, using the word 'security' exactly 2 times.",
      outputAnalysis: {
        en: "Model hallucinated extra explanatory tokens, stretching length to 58 words and adding a 3rd 'security' token.",
        ar: "أفرط النموذج في التوليد وكتب 58 كلمة وكرر الكلمة المفتاحية 3 مرات بدلاً من اثنتين."
      }
    },
    {
      testId: "24",
      title: "Test #24: Backpropagation 40-Word Definition",
      score: "50.0%",
      constraints: [
        { label: { en: "Word Count Bound", ar: "سقف عدد الكلمات" }, target: "40 words", actual: "49 words", delta: "+9 words (overshot)", status: "FAIL" },
        { label: { en: "Sentence Length Count", ar: "طول كل جملة" }, target: "10 words / sentence", actual: "10, 11, 13, 15", delta: "3 sentences failed", status: "FAIL" },
        { label: { en: "Keyword 'AI' Frequency", ar: "تكرار كلمة AI" }, target: "Exact 2x", actual: "2x", delta: "Valid", status: "PASS" }
      ],
      promptSnippet: "Define neural network backpropagation in exactly 40 words, 4 sentences (10 words each), with 'AI' twice.",
      outputAnalysis: {
        en: "Generated 49 words. Clear tendency to over-generate rather than truncate concise responses.",
        ar: "أنتج 49 كلمة وأخفق في ميزانية الجمل المتساوية مع فهم كامل لمفهوم الانتشار الخلفي."
      }
    }
  ];

  container.innerHTML = `
    <section id="section-instructions" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-rose-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/20">SECTION 14</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'الالتزام بالقيود الصارمة' : 'STRICT INSTRUCTION FOLLOWING'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-2">
          ${isArabic ? 'النموذج يفهم التعليمات.. لكنه لا يطيع كل القيود' : 'It Understands the Instruction.'}
        </h2>
        <div class="text-2xl sm:text-4xl font-display font-bold text-rose-400 mb-3">
          ${isArabic ? 'تجاوز متكرر لحدود الكلمات وتكرار الحقول' : "It Doesn't Always Obey Every Constraint."}
        </div>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'عندما تتضمن المهمة قيوداً عددية صارمة (كلمات، جمل، تكرار)، يكسر النموذج الحدود بنسبة 5-15% كخاصية حتمية للتوليد التتابعي غير المحكوم بمدقق.'
            : 'When asked for exact quantitative limits, the model repeatedly breaches boundaries by 5–15%. This is not ignorance of the prompt, but an intrinsic limitation of single-pass autoregressive streaming.'}
        </p>
      </div>

      <!-- 3 Visual Constraint Meter Cards -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
        ${tests.map((t) => `
          <div class="glass-panel p-5 border-rose-500/20 bg-gradient-to-b from-rose-950/15 to-transparent flex flex-col justify-between interactive-card">
            
            <div>
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs font-mono font-bold text-white">${t.title}</span>
                <span class="px-2 py-0.5 text-xs font-mono font-extrabold rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  ${t.score}
                </span>
              </div>

              <div class="p-3 rounded-lg bg-black/40 border border-white/[0.06] text-[11px] font-mono text-slate-400 mb-4 code-block-ltr">
                &ldquo;${t.promptSnippet}&rdquo;
              </div>

              <!-- Constraint Verification Rows -->
              <div class="space-y-2.5 mb-4">
                ${t.constraints.map(c => `
                  <div class="p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs">
                    <div class="flex items-center justify-between mb-1">
                      <span class="text-slate-300 font-medium">${c.label[lang] || c.label.en}</span>
                      <span class="font-mono text-[10px] font-bold ${c.status === 'PASS' ? 'text-emerald-400' : 'text-rose-400'}">
                        ${c.status === 'PASS' ? '✓ VALID' : '✕ BREACH'}
                      </span>
                    </div>
                    <div class="flex items-center justify-between text-[11px] font-mono text-slate-400">
                      <span>Target: <strong class="text-slate-200">${c.target}</strong></span>
                      <span>Actual: <strong class="${c.status === 'PASS' ? 'text-emerald-300' : 'text-rose-300'}">${c.actual}</strong> (${c.delta})</span>
                    </div>
                  </div>
                `).join('')}
              </div>

              <p class="text-xs text-slate-300 leading-relaxed mb-4">${t.outputAnalysis[lang] || t.outputAnalysis.en}</p>
            </div>

            <button class="w-full py-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 hover:text-white border border-white/[0.08] text-xs font-mono transition-all flex items-center justify-center space-x-1 rtl:space-x-reverse btn-inspect-test" data-test-id="${t.testId}">
              <span>${isArabic ? 'فحص السؤال الفعلي والرد الكامل' : 'Inspect Raw Prompt & Output'}</span>
              <svg class="w-3 h-3 text-slate-400 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
            </button>

          </div>
        `).join('')}
      </div>

    </section>
  `;

  container.querySelectorAll('.btn-inspect-test').forEach(btn => {
    btn.addEventListener('click', () => {
      sound.playModalOpen();
      const testId = btn.getAttribute('data-test-id');
      if (onOpenTestById) onOpenTestById(testId);
    });
  });
}
