import { ARCHITECTURE_LAYERS } from '../data/benchmarkData.js';
import { sound } from '../audio/soundFX.js';

export function renderArchitectureSection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';
  let activeLayerId = "task_analyzer";

  function render() {
    const activeLayer = ARCHITECTURE_LAYERS.find(l => l.id === activeLayerId) || ARCHITECTURE_LAYERS[0];

    const pipelineSteps = [
      { id: "step_user", name: { en: "User Request", ar: "طلب المستخدم" }, tag: "INPUT", color: "border-slate-600 text-slate-300" },
      { id: "task_analyzer", name: { en: "Task Analyzer", ar: "محلل المهام" }, tag: "LAYER 01", color: "border-emerald-500/60 text-emerald-300 bg-emerald-950/20" },
      { id: "step_model", name: { en: "MiniMax-M3", ar: "معالج M3" }, tag: "LLM CORE", color: "border-cyan-500/60 text-cyan-300 bg-cyan-950/20" },
      { id: "deterministic_validators", name: { en: "Validators", ar: "مدققات حتمية" }, tag: "LAYER 02", color: "border-amber-500/60 text-amber-300 bg-amber-950/20" },
      { id: "reasoning_verifier", name: { en: "Verifier", ar: "فاحص الاستدلال" }, tag: "LAYER 03", color: "border-violet-500/60 text-violet-300 bg-violet-950/20" },
      { id: "targeted_retry", name: { en: "Retry Loop", ar: "إعادة موجهة" }, tag: "LAYER 04", color: "border-rose-500/60 text-rose-300 bg-rose-950/20" },
      { id: "step_output", name: { en: "Verified Output", ar: "مخرجات مدققة" }, tag: "100% PASS", color: "border-emerald-400 text-emerald-200 bg-emerald-900/30" }
    ];

    container.innerHTML = `
      <section id="section-architecture" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
        
        <!-- Section Tag -->
        <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
          <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 24</span>
          <span class="text-slate-500">&bull;</span>
          <span class="text-slate-400">${isArabic ? 'معمارية التحقق والإنتاج المحدثة' : 'PRODUCTION SYSTEMS ARCHITECTURE'}</span>
        </div>

        <!-- Headline -->
        <div class="mb-8 sm:mb-10">
          <h2 class="fluid-section-title font-display font-bold text-white tracking-tight mb-3">
            ${isArabic ? 'المعمارية الإنتاجية المحدثة: 5 طبقات حتمية' : 'The Upgraded 5-Layer Validation Architecture'}
          </h2>
          <p class="fluid-body max-w-3xl text-slate-400 leading-relaxed">
            ${isArabic 
              ? 'مخطط هندسي متكامل يوضح كيف تحيط طبقات التدقيق الحتمية بنموذج MiniMax-M3 لرفع الاعتمادية من 74.8% إلى أكثر من 96%.'
              : 'An interactive production blueprint demonstrating how 5 deterministic validation layers wrap MiniMax-M3 to elevate reliability from 74.8% to 96%+ in mission-critical environments.'}
          </p>
        </div>

        <!-- Responsive Visual Pipeline Diagram -->
        <div class="glass-panel p-4 sm:p-6 mb-8 border-emerald-500/20 bg-[#07090e]">
          <div class="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-4 flex items-center justify-between">
            <span>${isArabic ? '⚡ مسار التدقيق البرمجي الآلي (End-to-End Pipeline)' : '⚡ End-to-End Execution & Validation Pipeline'}</span>
            <span class="text-emerald-400 font-bold">${isArabic ? 'انقر على أي طبقة للتفاصيل' : 'Click layer to inspect'}</span>
          </div>

          <!-- Flow Container: Horizontal on Desktop, Wrapped on Tablet, Vertical on Mobile -->
          <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 rtl:md:flex-row-reverse">
            ${pipelineSteps.map((step, idx) => `
              <div class="flex-1 p-3 rounded-xl border ${step.color} ${step.id === activeLayerId ? 'ring-2 ring-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)]' : ''} cursor-pointer transition-all hover:scale-[1.02] arch-pipe-node" data-layer-id="${step.id}">
                <div class="flex items-center justify-between text-[9px] font-mono mb-1">
                  <span class="opacity-80">${step.tag}</span>
                  <span class="opacity-60">${(idx + 1).toString().padStart(2, '0')}</span>
                </div>
                <div class="font-bold text-xs sm:text-sm tracking-tight truncate">${step.name[lang] || step.name.en}</div>
              </div>
              ${idx < pipelineSteps.length - 1 ? `
                <div class="flex items-center justify-center text-slate-500 py-1 md:py-0 shrink-0">
                  <!-- Down arrow on mobile, right arrow on desktop -->
                  <svg class="w-4 h-4 md:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
                  <svg class="w-4 h-4 hidden md:block rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"></path></svg>
                </div>
              ` : ''}
            `).join('')}
          </div>
        </div>

        <!-- 5 Layers Deep Dive & Tabs -->
        <div class="glass-panel p-5 sm:p-8 border-white/[0.1] bg-[#090b10] rounded-2xl mb-8">
          
          <!-- 5 Layers Tabs Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 mb-8">
            ${ARCHITECTURE_LAYERS.map(l => `
              <div class="p-3.5 rounded-xl cursor-pointer transition-all border ${l.id === activeLayerId ? 'bg-emerald-950/40 border-emerald-500/50 shadow-lg text-white' : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/[0.08] text-slate-300'} arch-layer-tab" data-layer-id="${l.id}">
                <div class="flex items-center justify-between text-[10px] font-mono mb-1.5">
                  <span class="text-emerald-400 font-bold">${l.num}</span>
                  <span class="text-slate-500">${l.tag}</span>
                </div>
                <div class="text-xs font-bold leading-snug truncate">${l.name[lang] || l.name.en}</div>
              </div>
            `).join('')}
          </div>

          <!-- Active Layer Deep Dive Box -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-white/[0.08] animate-fade-in">
            
            <!-- Rules & Description (6 cols) -->
            <div class="lg:col-span-6 space-y-4">
              <div>
                <span class="text-xs font-mono text-emerald-400 font-bold uppercase">${activeLayer.num} &bull; ${activeLayer.tag}</span>
                <h3 class="text-lg font-display font-bold text-white mb-2">${activeLayer.name[lang] || activeLayer.name.en}</h3>
                <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${activeLayer.desc[lang] || activeLayer.desc.en}</p>
              </div>

              <div class="space-y-2">
                <div class="text-[11px] font-mono text-slate-400 uppercase font-semibold">
                  ${isArabic ? 'قواعد التشغيل الآلية الحتمية:' : 'Deterministic Rules Enforced:'}
                </div>
                <ul class="space-y-1.5 text-xs sm:text-sm text-slate-300">
                  ${activeLayer.rules.map(r => `
                    <li class="flex items-start space-x-2 rtl:space-x-reverse">
                      <span class="text-emerald-400 font-bold mt-0.5 shrink-0">✓</span>
                      <span>${r[lang] || r.en}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>
            </div>

            <!-- Code Execution Window (6 cols) -->
            <div class="lg:col-span-6 rounded-xl bg-black/80 border border-white/[0.08] p-4 flex flex-col justify-between code-block-ltr">
              <div class="flex items-center justify-between text-xs font-mono text-slate-400 pb-2 mb-2 border-b border-white/[0.06]">
                <span class="truncate">Pipeline Implementation Code</span>
                <span class="text-emerald-400 font-semibold shrink-0 ml-2">${activeLayer.id}.ts</span>
              </div>
              <div class="code-container">
                <pre class="font-mono text-xs text-emerald-300 leading-relaxed whitespace-pre">${activeLayer.code}</pre>
              </div>
            </div>

          </div>

        </div>

      </section>
    `;

    container.querySelectorAll('.arch-layer-tab, .arch-pipe-node').forEach(tab => {
      tab.addEventListener('click', () => {
        const id = tab.getAttribute('data-layer-id');
        if (id && id.startsWith('layer_') || ARCHITECTURE_LAYERS.some(l => l.id === id)) {
          sound.playClick();
          activeLayerId = id;
          render();
        }
      });
    });
  }

  render();
}
