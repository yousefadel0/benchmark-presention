import { sound } from '../audio/soundFX.js';

export function renderStructuredOutputSection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';

  container.innerHTML = `
    <section id="section-structured" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 13</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'المخرجات المهيكلة مقابل قيود النصوص' : 'STRUCTURED OUTPUT vs PROSE CONSTRAINTS'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-3">
          ${isArabic ? 'عندما تتحول القيود إلى كود مهيكل.. يتفوق النموذج' : 'When Rules Become Structure, It Performs.'}
        </h2>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'كشف التقييم عن مفارقة جوهرية: عندما تصاغ الشروط كمخطط برمجي (JSON AST Schema) يحقق النموذج دقة 100%. وعندما تصاغ كشروط نصية إنشائية يتراجع الأداء.'
            : 'The benchmark revealed a profound dichotomy: when constraints are defined as machine-readable schemas (JSON AST), MiniMax-M3 achieves 100% precision. When formulated as natural language word limits, it frequently drifts.'}
        </p>
      </div>

      <!-- Two-Column Side-by-Side Deep Dive -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        
        <!-- Left: Test #09 Structured JSON Success (7 cols) -->
        <div class="lg:col-span-7 glass-panel p-6 border-emerald-500/30 bg-gradient-to-b from-emerald-950/20 to-transparent flex flex-col justify-between">
          
          <div>
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center space-x-2 rtl:space-x-reverse">
                <span class="px-2 py-0.5 text-xs font-mono rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">Test #09</span>
                <span class="text-xs font-display font-bold text-white">${isArabic ? 'استخراج مخطط JSON للموظفين' : 'Strict HR JSON Schema'}</span>
              </div>
              <span class="text-xl font-mono font-extrabold text-emerald-400">20 / 20 (100%)</span>
            </div>

            <!-- Validation Badges -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 text-[11px] font-mono">
              <div class="p-2 rounded bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 flex items-center space-x-1 rtl:space-x-reverse">
                <span>✓</span><span>Valid JSON AST</span>
              </div>
              <div class="p-2 rounded bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 flex items-center space-x-1 rtl:space-x-reverse">
                <span>✓</span><span>Exact Keys</span>
              </div>
              <div class="p-2 rounded bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 flex items-center space-x-1 rtl:space-x-reverse">
                <span>✓</span><span>Type Correct</span>
              </div>
              <div class="p-2 rounded bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 flex items-center space-x-1 rtl:space-x-reverse">
                <span>✓</span><span>Zero Prose</span>
              </div>
            </div>

            <!-- JSON Code Window (LTR) -->
            <div class="p-4 rounded-xl bg-black/60 border border-white/[0.08] font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto code-block-ltr">
              <span class="text-slate-500">{</span><br />
              &nbsp;&nbsp;<span class="code-token-keyword">"department"</span>: <span class="code-token-string">"Engineering"</span>,<br />
              &nbsp;&nbsp;<span class="code-token-keyword">"headcount"</span>: <span class="code-token-number">42</span>,<br />
              &nbsp;&nbsp;<span class="code-token-keyword">"roles"</span>: [<br />
              &nbsp;&nbsp;&nbsp;&nbsp;{ <span class="code-token-keyword">"id"</span>: <span class="code-token-number">101</span>, <span class="code-token-keyword">"title"</span>: <span class="code-token-string">"Staff Distributed Systems Engineer"</span>, <span class="code-token-keyword">"clearance"</span>: <span class="code-token-type">true</span> },<br />
              &nbsp;&nbsp;&nbsp;&nbsp;{ <span class="code-token-keyword">"id"</span>: <span class="code-token-number">102</span>, <span class="code-token-keyword">"title"</span>: <span class="code-token-string">"Security SRE"</span>, <span class="code-token-keyword">"clearance"</span>: <span class="code-token-type">true</span> }<br />
              &nbsp;&nbsp;],<br />
              &nbsp;&nbsp;<span class="code-token-keyword">"budget_allocated"</span>: <span class="code-token-number">1425000.00</span><br />
              <span class="text-slate-500">}</span>
            </div>
          </div>

          <div class="mt-4 text-xs text-slate-300">
            <strong>${isArabic ? 'الاستنتاج الجوهري:' : 'Key Insight:'}</strong>
            ${isArabic ? 'توجيه النموذج عبر قواعد AST الرسمية يمنع الشوائب النصية ويحقق أعلى معدلات الدقة.' : 'Formal syntax guides token probability into deterministic paths, making JSON output an absolute strength.'}
          </div>

        </div>

        <!-- Right: The Contrast Callout (5 cols) -->
        <div class="lg:col-span-5 glass-panel p-6 border-white/[0.08] flex flex-col justify-between">
          
          <div>
            <div class="text-xs font-mono text-slate-400 uppercase tracking-wider mb-4 flex items-center space-x-2 rtl:space-x-reverse">
              <span class="w-2 h-2 rounded-full bg-rose-400"></span>
              <span>${isArabic ? 'المقارنة الهندسية الصريحة' : 'The Architectural Contrast'}</span>
            </div>

            <!-- Comparison Table -->
            <div class="space-y-4 mb-6">
              <div class="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20">
                <div class="flex items-center justify-between text-xs font-mono mb-1">
                  <span class="text-emerald-400 font-bold">${isArabic ? 'القيود المهيكلة (JSON AST)' : 'Structured AST Constraints'}</span>
                  <span class="text-emerald-300 font-bold">100% Score</span>
                </div>
                <p class="text-xs text-slate-300">${isArabic ? 'قواعد المخطط تحجب الرموز غير المطابقة أثناء التوليد. صفر شوائب.' : 'Strict grammar masks invalid tokens during decoding. Zero hallucinated wrapper tokens.'}</p>
              </div>

              <div class="p-4 rounded-xl bg-rose-950/20 border border-rose-500/20">
                <div class="flex items-center justify-between text-xs font-mono mb-1">
                  <span class="text-rose-400 font-bold">${isArabic ? 'القيود النصية اللفظية' : 'Natural Language Length Limits'}</span>
                  <span class="text-rose-300 font-bold">55.7% Score</span>
                </div>
                <p class="text-xs text-slate-300">${isArabic ? 'التوليد التتابعي يفتقر لعداد كلمات داخلي في وضع السرد الإنشائي.' : 'Autoregressive generation lacks self-token counters in prose mode, causing word overshoots.'}</p>
              </div>
            </div>
          </div>

          <div class="p-3.5 rounded-xl bg-black/40 border border-white/[0.08] text-xs font-mono text-slate-400">
            💡 <strong>${isArabic ? 'التطبيق العملي:' : 'Engineering Rule:'}</strong>
            ${isArabic ? 'قم دائماً بهيكلة المتطلبات في صورة مخططات برمجية (JSON / YAML) قبل تمريرها للنموذج.' : 'Always serialize constraints into structured schemas before delegating to the model.'}
          </div>

        </div>

      </div>

    </section>
  `;
}
