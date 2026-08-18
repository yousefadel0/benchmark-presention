import { ARCHITECTURE_LAYERS } from '../data/benchmarkData.js';
import { sound } from '../audio/soundFX.js';

export function renderArchitectureSection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';
  let activeLayerId = "task_analyzer";

  function render() {
    const activeLayer = ARCHITECTURE_LAYERS.find(l => l.id === activeLayerId) || ARCHITECTURE_LAYERS[0];

    container.innerHTML = `
      <section id="section-architecture" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
        
        <!-- Section Tag -->
        <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
          <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 24</span>
          <span class="text-slate-500">&bull;</span>
          <span class="text-slate-400">${isArabic ? 'معمارية التحقق والإنتاج المحدثة' : 'PRODUCTION SYSTEMS ARCHITECTURE'}</span>
        </div>

        <!-- Headline -->
        <div class="mb-10">
          <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-3">
            ${isArabic ? 'المعمارية الإنتاجية المحدثة: 5 طبقات حتمية' : 'The Upgraded 5-Layer Validation Architecture'}
          </h2>
          <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
            ${isArabic 
              ? 'مخطط هندسي متكامل يوضح كيف تحيط طبقات التدقيق الحتمية بنموذج MiniMax-M3 لرفع الاعتمادية من 74.8% إلى أكثر من 96%.'
              : 'An interactive production blueprint demonstrating how 5 deterministic validation layers wrap MiniMax-M3 to elevate reliability from 74.8% to 96%+ in mission-critical environments.'}
          </p>
        </div>

        <!-- Architecture Interactive Blueprint -->
        <div class="glass-panel p-6 sm:p-10 border-white/[0.1] bg-[#090b10] rounded-2xl mb-8">
          
          <!-- 5 Layers Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
            ${ARCHITECTURE_LAYERS.map(l => `
              <div class="p-4 rounded-xl cursor-pointer transition-all border ${l.id === activeLayerId ? 'bg-emerald-950/40 border-emerald-500/50 shadow-lg text-white' : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/[0.08] text-slate-300'} arch-layer-tab" data-layer-id="${l.id}">
                <div class="flex items-center justify-between text-[10px] font-mono mb-2">
                  <span class="text-emerald-400 font-bold">${l.num}</span>
                  <span class="text-slate-500">${l.tag}</span>
                </div>
                <div class="text-xs font-bold leading-snug mb-1">${l.name[lang] || l.name.en}</div>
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
                <p class="text-xs text-slate-300 leading-relaxed">${activeLayer.desc[lang] || activeLayer.desc.en}</p>
              </div>

              <div class="space-y-2">
                <div class="text-[11px] font-mono text-slate-400 uppercase font-semibold">
                  ${isArabic ? 'قواعد التشغيل الآلية:' : 'Deterministic Rules Enforced:'}
                </div>
                <ul class="space-y-1.5 text-xs text-slate-300">
                  ${activeLayer.rules.map(r => `
                    <li class="flex items-start space-x-2 rtl:space-x-reverse">
                      <span class="text-emerald-400 font-bold mt-0.5">✓</span>
                      <span>${r[lang] || r.en}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>
            </div>

            <!-- Code Execution Window (6 cols) -->
            <div class="lg:col-span-6 rounded-xl bg-black/80 border border-white/[0.08] p-4 flex flex-col justify-between code-block-ltr">
              <div class="flex items-center justify-between text-xs font-mono text-slate-400 pb-2 mb-2 border-b border-white/[0.06]">
                <span>Pipeline Implementation Code</span>
                <span class="text-emerald-400 font-semibold">${activeLayer.id}.ts</span>
              </div>
              <pre class="font-mono text-xs text-emerald-300 leading-relaxed overflow-x-auto whitespace-pre-wrap">${activeLayer.code}</pre>
            </div>

          </div>

        </div>

      </section>
    `;

    container.querySelectorAll('.arch-layer-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        sound.playClick();
        activeLayerId = tab.getAttribute('data-layer-id');
        render();
      });
    });
  }

  render();
}
