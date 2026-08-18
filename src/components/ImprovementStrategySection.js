import { sound } from '../audio/soundFX.js';

export function renderImprovementStrategySection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';

  container.innerHTML = `
    <section id="section-improvement-strategy" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 23</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'استراتيجية التطوير والحل' : 'IMPROVEMENT STRATEGY'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10 text-center max-w-3xl mx-auto">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-3">
          ${isArabic ? 'من مجرد نموذج إلى منظومة إنتاجية متكاملة' : 'From Raw Model to Reliable System'}
        </h2>
        <p class="text-base sm:text-lg text-slate-300 leading-relaxed">
          ${isArabic 
            ? 'الهدف ليس استبدال MiniMax-M3 بنموذج آخر، بل بناء منظومة تحقق هندسية حتمية تحيط بالنموذج وتضمن جودة المخرجات.'
            : 'The goal is not necessarily to replace MiniMax-M3. The goal is to surround it with deterministic reliability layers that intercept errors and guarantee 96%+ production uptime.'}
        </p>
      </div>

      <!-- Strategy Pillars Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-8">
        
        <div class="glass-panel p-6 border-cyan-500/30 bg-cyan-950/10 flex flex-col justify-between">
          <div>
            <div class="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-300 font-mono font-bold flex items-center justify-center mb-3">1</div>
            <h3 class="text-base font-bold text-white mb-2">${isArabic ? 'استخراج القيود مسبقاً' : 'Pre-Flight Constraint Extraction'}</h3>
            <p class="text-xs text-slate-300 leading-relaxed">
              ${isArabic 
                ? 'تحويل متطلبات المستخدم اللفظية إلى قواعد برمجية صريحة (JSON Schemas, Token Ceilings) قبل التوليد.'
                : 'Convert natural-language prompt requirements into machine-verifiable JSON rules before calling the model.'}
            </p>
          </div>
        </div>

        <div class="glass-panel p-6 border-purple-500/30 bg-purple-950/10 flex flex-col justify-between">
          <div>
            <div class="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-300 font-mono font-bold flex items-center justify-center mb-3">2</div>
            <h3 class="text-base font-bold text-white mb-2">${isArabic ? 'التدقيق الحتمي الموازي' : 'Parallel Deterministic Validation'}</h3>
            <p class="text-xs text-slate-300 leading-relaxed">
              ${isArabic 
                ? 'تشغيل 5 فاحصات غير معتمدة على الذكاء الاصطناعي لفحص الطول والشفرات والعمليات الحسابية في أقل من 2ms.'
                : 'Execute 5 non-LLM algorithmic validators in parallel (<2ms) to check lengths, AST schemas, math, and fields.'}
            </p>
          </div>
        </div>

        <div class="glass-panel p-6 border-emerald-500/30 bg-emerald-950/10 flex flex-col justify-between">
          <div>
            <div class="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-300 font-mono font-bold flex items-center justify-center mb-3">3</div>
            <h3 class="text-base font-bold text-white mb-2">${isArabic ? 'إعادة المحاولة الموجهة' : 'Targeted Telemetry Auto-Retry'}</h3>
            <p class="text-xs text-slate-300 leading-relaxed">
              ${isArabic 
                ? 'عند فشل أي فحص، يتم إرسال رسالة توجيهية دقيقة بفروق الأرقام للنموذج لتعديل الخطأ فوراً.'
                : 'If validation fails, inject exact delta feedback into context to guide focused self-correction.'}
            </p>
          </div>
        </div>

      </div>

    </section>
  `;
}
