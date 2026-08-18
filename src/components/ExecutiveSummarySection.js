import { sound } from '../audio/soundFX.js';

export function renderExecutiveSummarySection(container, { lang = 'en', onOpenPresentation, onOpenTestExplorer }) {
  const isArabic = lang === 'ar';

  container.innerHTML = `
    <section id="section-executive-summary" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 02</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'الملخص التنفيذي' : 'EXECUTIVE SUMMARY'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-8">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-2">
          ${isArabic ? 'نظرة عامة على MiniMax-M3' : 'MiniMax-M3 at a Glance'}
        </h2>
        <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
          ${isArabic 
            ? 'نتائج تقييم 25 اختباراً يدوياً واقعياً لفحص قدرات النموذج وحدود اعتماديته في بيئات العمل الحقيقية.'
            : 'Core takeaways from our 25-test manual UI evaluation examining raw model capability vs production reliability.'}
        </p>
      </div>

      <!-- High Impact 3-Column Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        
        <!-- Col 1: Score & Point Matrix (4 cols) -->
        <div class="lg:col-span-4 glass-panel p-6 sm:p-8 border-emerald-500/30 bg-gradient-to-b from-emerald-950/20 to-transparent flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between text-xs font-mono text-slate-400 mb-4">
              <span>${isArabic ? 'التقييم المعياري اليدوي' : 'MANUAL UI BENCHMARK'}</span>
              <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">25 Tests</span>
            </div>

            <div class="text-6xl sm:text-7xl font-display font-black text-white tracking-tight mb-2 font-mono">
              74.8 <span class="text-xl font-normal text-slate-500">/ 100</span>
            </div>

            <div class="text-xs font-mono text-emerald-400/90 mb-4">
              ${isArabic ? 'الدرجات الفعلية: 449.5 من أصل 601 نقطة' : 'Raw Point Total: 449.5 / 601 Points'}
            </div>

            <p class="text-xs text-slate-300 leading-relaxed mb-6">
              ${isArabic 
                ? 'حقق النموذج 74.8% كأداء عام متوازن عبر 8 أبعاد تقييمية شملت البرمجة والمنطق والعربية والسياق الطويل.'
                : 'Aggregated across 25 explicit scoring rubrics evaluating reasoning, knowledge, coding, Arabic, context, and instruction following.'}
            </p>
          </div>

          <div class="p-3.5 rounded-xl bg-black/40 border border-white/[0.08] text-xs font-mono text-slate-300 flex items-center justify-between">
            <span>${isArabic ? 'مستوى الجاهزية:' : 'Readiness:'}</span>
            <span class="text-amber-300 font-bold">${isArabic ? 'مشروط بطبقات التحقق' : 'Conditionally Ready'}</span>
          </div>
        </div>

        <!-- Col 2: Strongest Areas vs Main Risks (8 cols) -->
        <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          <!-- Strongest Areas -->
          <div class="glass-panel p-6 border-emerald-500/20 bg-emerald-950/10 flex flex-col justify-between">
            <div>
              <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider mb-4">
                <svg class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path></svg>
                <span>${isArabic ? 'أبرز نقاط القوة (100%)' : 'Strongest Areas'}</span>
              </div>

              <div class="space-y-3">
                <div class="p-3 rounded-lg bg-black/30 border border-emerald-500/20 flex items-center justify-between">
                  <span class="text-xs font-semibold text-white">${isArabic ? 'المعرفة التقنية وهندسة النظم' : 'Technical Knowledge'}</span>
                  <span class="font-mono text-xs font-bold text-emerald-400">100%</span>
                </div>
                <div class="p-3 rounded-lg bg-black/30 border border-emerald-500/20 flex items-center justify-between">
                  <span class="text-xs font-semibold text-white">${isArabic ? 'تصحيح الأكواد والتزامن' : 'Code Debugging'}</span>
                  <span class="font-mono text-xs font-bold text-emerald-400">100%</span>
                </div>
                <div class="p-3 rounded-lg bg-black/30 border border-emerald-500/20 flex items-center justify-between">
                  <span class="text-xs font-semibold text-white">${isArabic ? 'المخرجات المهيكلة (JSON)' : 'Structured JSON'}</span>
                  <span class="font-mono text-xs font-bold text-emerald-400">100%</span>
                </div>
                <div class="p-3 rounded-lg bg-black/30 border border-emerald-500/20 flex items-center justify-between">
                  <span class="text-xs font-semibold text-white">${isArabic ? 'منطق المجموعات الثابت' : 'Set Reasoning & Invariance'}</span>
                  <span class="font-mono text-xs font-bold text-emerald-400">100%</span>
                </div>
              </div>
            </div>

            <div class="mt-4 text-[11px] font-mono text-slate-400">
              ✓ ${isArabic ? 'دقة متناهية في البيئات المغلقة والمهيكلة.' : 'Flawless in formal grammar and isolated logic.'}
            </div>
          </div>

          <!-- Main Risks -->
          <div class="glass-panel p-6 border-rose-500/20 bg-rose-950/10 flex flex-col justify-between">
            <div>
              <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-rose-400 font-bold uppercase tracking-wider mb-4">
                <svg class="w-4 h-4 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                <span>${isArabic ? 'المخاطر الرئيسية ومواضع الضعف' : 'Main Vulnerabilities'}</span>
              </div>

              <div class="space-y-3">
                <div class="p-3 rounded-lg bg-black/30 border border-rose-500/20 flex items-center justify-between">
                  <span class="text-xs font-semibold text-white">${isArabic ? 'الاستدلال المعقد ومتعدد الفروع' : 'Complex Reasoning'}</span>
                  <span class="font-mono text-xs font-bold text-rose-400">${isArabic ? 'غير مستقر' : 'Unstable (58.9%)'}</span>
                </div>
                <div class="p-3 rounded-lg bg-black/30 border border-rose-500/20 flex items-center justify-between">
                  <span class="text-xs font-semibold text-white">${isArabic ? 'الالتزام الصارم بالقيود والأطوال' : 'Strict Constraints'}</span>
                  <span class="font-mono text-xs font-bold text-rose-400">${isArabic ? 'ضعيف' : 'Weak (55.7%)'}</span>
                </div>
                <div class="p-3 rounded-lg bg-black/30 border border-rose-500/20 flex items-center justify-between">
                  <span class="text-xs font-semibold text-white">${isArabic ? 'تتبع الحالة في السياق الطويل' : 'State Tracking'}</span>
                  <span class="font-mono text-xs font-bold text-amber-400">${isArabic ? 'انحراف تدريجي' : 'Drift (70.8%)'}</span>
                </div>
                <div class="p-3 rounded-lg bg-black/30 border border-rose-500/20 flex items-center justify-between">
                  <span class="text-xs font-semibold text-white">${isArabic ? 'اتساق المسودة مع الناتج المعلن' : 'Scratchpad Consistency'}</span>
                  <span class="font-mono text-xs font-bold text-rose-400">${isArabic ? 'انفصال' : 'Decoupled (65.0%)'}</span>
                </div>
              </div>
            </div>

            <div class="mt-4 text-[11px] font-mono text-slate-400">
              ⚠️ ${isArabic ? 'يتطلب طبقة تدقيق حتمية للتحكم بالنواتج.' : 'Requires external validation guardrails.'}
            </div>
          </div>

        </div>

      </div>

      <!-- One-Line Verdict Banner -->
      <div class="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-950/30 via-slate-900/60 to-rose-950/20 border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="space-y-1">
          <div class="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-bold">
            ${isArabic ? 'الخلاصة التنفيذية للمختبر' : 'CORE EXECUTIVE CONCLUSION'}
          </div>
          <div class="text-base sm:text-lg font-display font-bold text-white leading-snug">
            ${isArabic 
              ? 'نموذج قوي للاستخدامات العامة، لكن نشره في بيئات الإنتاج الحساسة يتطلب إضافة طبقات تحقق وتدقيق مستقلة.'
              : 'Strong general-purpose model, but production deployment should include validation and verification layers.'}
          </div>
        </div>

        <div class="shrink-0 flex items-center space-x-2 rtl:space-x-reverse">
          <button id="exec-btn-explorer" class="px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/[0.12] text-xs font-mono font-medium transition-all">
            ${isArabic ? 'استعراض الاختبارات' : 'Inspect 25 Tests'}
          </button>
        </div>
      </div>

    </section>
  `;

  document.getElementById('exec-btn-explorer')?.addEventListener('click', () => {
    sound.playModalOpen();
    if (onOpenTestExplorer) onOpenTestExplorer();
  });
}
