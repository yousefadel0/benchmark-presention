import { sound } from '../audio/soundFX.js';

export function renderCodingExecutionSection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';

  container.innerHTML = `
    <section id="section-coding-execution" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 25</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'حلقة التنفيذ البرمجي المستقل' : 'CODING EXECUTION & SANDBOX LOOP'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-2">
          ${isArabic ? 'تحويل "الكود يبدو سليماً" إلى "الكود تم اختباره بنجاح"' : 'From "Code Looks Right" to "Code Passed Tests"'}
        </h2>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'لا نكتفي بطلب الكود من النموذج والاعتماد عليه؛ بل نقوم بتشغيل الكود المولد آلياً داخل بيئة آمنة (Sandbox) مع اختبارات الوحدة قبل تسليمه.'
            : 'Instead of relying on visual code inspection, the production architecture executes generated code inside an isolated sandbox against synthetic unit tests, feeding runtime tracebacks back into the model.'}
        </p>
      </div>

      <!-- Interactive Execution Loop Diagram -->
      <div class="glass-panel p-6 sm:p-10 border-white/[0.1] bg-[#090b10] rounded-2xl mb-8">
        
        <div class="grid grid-cols-1 md:grid-cols-5 gap-3 font-mono text-xs mb-8">
          
          <div class="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] text-center">
            <span class="text-slate-500 block mb-1">1. PROMPT</span>
            <span class="text-white font-bold">Client Coding Task</span>
          </div>

          <div class="p-4 rounded-xl bg-slate-900 border border-slate-700 text-center">
            <span class="text-emerald-400 block mb-1">2. MODEL</span>
            <span class="text-white font-bold">MiniMax-M3 Synthesis</span>
          </div>

          <div class="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/40 text-center">
            <span class="text-cyan-400 block mb-1">3. SANDBOX</span>
            <span class="text-white font-bold">Isolated Runner</span>
          </div>

          <div class="p-4 rounded-xl bg-purple-950/30 border border-purple-500/40 text-center">
            <span class="text-purple-400 block mb-1">4. TEST SUITE</span>
            <span class="text-white font-bold">Unit Test Evaluation</span>
          </div>

          <div class="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/50 text-center shadow-[0_0_20px_rgba(16,185,129,0.2)]">
            <span class="text-emerald-300 block mb-1">5. OUTPUT</span>
            <span class="text-emerald-200 font-bold">Verified Production Code</span>
          </div>

        </div>

        <!-- Before vs After Sandbox Comparison -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/[0.08] text-xs">
          
          <div class="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <div class="text-rose-400 font-bold uppercase font-mono">${isArabic ? 'بدون بيئة تشغيل واختبار' : 'Without Execution Sandbox'}</div>
            <p class="text-slate-300 leading-relaxed">
              ${isArabic 
                ? 'أخطاء التزامن الخفية (Deadlocks) أو أخطاء الأرقام العشرية (Test #04 و #21) تمر دون اكتشاف وتصل لبيئة الإنتاج.'
                : 'Subtle race conditions or floating-point comparison bugs (Tests #04 & #21) slip through and crash downstream production microservices.'}
            </p>
          </div>

          <div class="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
            <div class="text-emerald-400 font-bold uppercase font-mono">${isArabic ? 'مع بيئة التشغيل التلقائي' : 'With Execution Sandbox Feedback'}</div>
            <p class="text-slate-300 leading-relaxed">
              ${isArabic 
                ? 'يتم تشغيل الكود فورياً؛ وإذا فشل أي اختبار وحدة، يتم إرسال تقرير الخطأ للنموذج لتصحيحه تلقائياً حتى تجتاز جميع الاختبارات.'
                : 'The sandbox runs the code instantly. If an assertion fails, the traceback is injected into the model for automatic zero-human self-correction.'}
            </p>
          </div>

        </div>

      </div>

    </section>
  `;
}
