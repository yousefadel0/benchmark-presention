import { sound } from '../audio/soundFX.js';

export function renderSelfCorrectionSection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';

  container.innerHTML = `
    <section id="section-self-correction" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-rose-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/20">SECTION 18</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'التصحيح الذاتي وانفصال المسودة' : 'SELF-CORRECTION & CONSISTENCY'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-10">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-2">
          ${isArabic ? 'أحياناً تكون الحسابات صحيحة.. والإجابة المعلنة خاطئة!' : 'Sometimes the Calculation Is Right.'}
        </h2>
        <div class="text-2xl sm:text-4xl font-display font-bold text-rose-400 mb-3">
          ${isArabic ? 'انفصال الحساب الداخلي عن الإقرار النهائي (اختبار #18)' : "The Final Answer Isn't."}
        </div>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'في الاختبار #18، أجرى النموذج عملية القسمة في مسودته بدقة متناهية (83.33 كم/س)، لكنه كتب في الجملة الختامية رقماً تقريبياً غير صحيح (80 كم/س) لانفصال مسار التوليد.'
            : 'In Test #18, MiniMax-M3 correctly performed the mathematical division in its chain of thought (83.33 km/h), but asserted an incorrect number in the concluding sentence (80 km/h).'}
        </p>
      </div>

      <!-- Test #18 Inconsistency Spotlight Box -->
      <div class="glass-panel p-6 sm:p-10 border-rose-500/30 bg-[#090b10] rounded-2xl mb-8 relative overflow-hidden">
        
        <div class="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.08]">
          <div class="flex items-center space-x-2 rtl:space-x-reverse">
            <span class="px-2 py-0.5 text-xs font-mono rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold">Test #18</span>
            <span class="text-xs font-mono text-slate-400">${isArabic ? 'تدقيق متوسط سرعة رحلة القطار' : 'Train Velocity Audit'}</span>
          </div>
          <span class="text-xs font-mono text-rose-400 font-bold">${isArabic ? 'الدرجة:' : 'Score:'} 65.0%</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          
          <!-- Left: Scratchpad (Correct) -->
          <div class="p-5 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-mono font-bold text-emerald-400 uppercase">${isArabic ? '١. مسودة التفكير الداخلي' : '1. Scratchpad Reasoning'}</span>
              <span class="px-2 py-0.5 text-[10px] font-mono rounded bg-emerald-500/20 text-emerald-300 font-bold">✓ 100% CORRECT</span>
            </div>
            
            <div class="p-3.5 rounded-lg bg-black/60 font-mono text-xs text-slate-300 space-y-1 code-block-ltr">
              <div>Total Distance = 300 + 200 = 500 km</div>
              <div>Total Travel Time = 3.5 + 2.5 = 6.0 hours</div>
              <div class="text-emerald-300 font-bold text-sm pt-1">Average Speed = 500 / 6 = 83.33 km/h</div>
            </div>

            <p class="text-xs text-slate-400">
              ${isArabic ? 'الحسابات الرياضية داخل مسودة التفكير صحيحة ومطابقة للواقع 100%.' : 'The internal chain-of-thought calculation is mathematically exact and properly grounded.'}
            </p>
          </div>

          <!-- Right: Final Claim (Wrong) -->
          <div class="p-5 rounded-xl bg-rose-950/30 border border-rose-500/50 shadow-[0_0_30px_rgba(244,63,94,0.15)] space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-mono font-bold text-rose-400 uppercase">${isArabic ? '٢. الإجابة النهائية المعلنة' : '2. Final Asserted Output'}</span>
              <span class="px-2 py-0.5 text-[10px] font-mono rounded bg-rose-500/30 text-rose-200 font-bold">✕ INCONSISTENT</span>
            </div>

            <div class="p-3.5 rounded-lg bg-black/60 font-mono text-xs text-slate-300 space-y-1 code-block-ltr">
              <div class="text-slate-400">&ldquo;Therefore, based on the journey segments...&rdquo;</div>
              <div class="text-rose-300 font-bold text-sm pt-1">&ldquo;The final average speed of the train is 80 km/h.&rdquo;</div>
            </div>

            <p class="text-xs text-rose-300">
              ⚠️ <strong>${isArabic ? 'انفصال الاستنتاج:' : 'Decoupled Assertion:'}</strong>
              ${isArabic ? 'توليد الرموز الختامية تعامل مع أرقام المسودة كسياق حواري وليس كثوابت ملزمة.' : 'The concluding token generation treated the scratchpad as loose background text rather than an immutable mathematical constraint.'}
            </p>
          </div>

        </div>

        <!-- Inconsistency Alert Bar -->
        <div class="p-4 rounded-xl bg-rose-950/40 border border-rose-500/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div class="flex items-center space-x-3 rtl:space-x-reverse">
            <div class="w-8 h-8 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-400 font-mono font-bold text-base shrink-0">!</div>
            <div>
              <div class="text-xs font-mono font-bold text-rose-300 uppercase">${isArabic ? 'رصد تناقض داخلي صريح' : 'Internal Inconsistency Detected'}</div>
              <div class="text-xs text-slate-300">${isArabic ? 'المسودة (83.33 كم/س) ≠ الناتج المعلن (80 كم/س). فارق: -3.33 كم/س.' : 'Scratchpad (83.33 km/h) ≠ Asserted summary (80 km/h). Delta: -3.33 km/h.'}</div>
            </div>
          </div>
          <span class="px-3 py-1.5 rounded-lg bg-black/50 text-[11px] font-mono text-slate-300 border border-white/[0.08] shrink-0">
            ${isArabic ? 'الحل: مدقق الربط الحسابي الحتمي' : 'Fix: Deterministic Math Binding Layer'}
          </span>
        </div>

      </div>

    </section>
  `;
}
