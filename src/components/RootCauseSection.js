import { ROOT_CAUSES } from '../data/benchmarkData.js';
import { sound } from '../audio/soundFX.js';

export function renderRootCauseSection(container, { lang = 'en', onOpenTestById }) {
  const isArabic = lang === 'ar';
  let activeCauseId = "constraint_drift";

  function render() {
    const activeCause = ROOT_CAUSES.find(c => c.id === activeCauseId) || ROOT_CAUSES[0];

    container.innerHTML = `
      <section id="section-root-causes" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
        
        <!-- Section Tag -->
        <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-rose-400 mb-3">
          <span class="px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/20">SECTION 22</span>
          <span class="text-slate-500">&bull;</span>
          <span class="text-slate-400">${isArabic ? 'تحليل الأسباب الجذرية' : 'ROOT CAUSE ANALYSIS'}</span>
        </div>

        <!-- Headline -->
        <div class="mb-8">
          <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-2">
            ${isArabic ? 'الأسباب الجذرية الخمسة لانحراف الأداء' : '5 Architectural Root Causes'}
          </h2>
          <p class="text-base text-slate-400 max-w-3xl leading-relaxed">
            ${isArabic 
              ? 'انقر على أي سبب جذري لاستعراض الاختبارات المرتبطة به، والأثر التشغيلي، وطريقة العلاج المقترحة.'
              : 'Click any root cause to inspect observed test failures, operational impact, and recommended architectural fixes.'}
          </p>
        </div>

        <!-- Interactive 5-Cause Tabs Grid -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
          ${ROOT_CAUSES.map(rc => `
            <div class="p-4 rounded-xl cursor-pointer transition-all border ${rc.id === activeCauseId ? 'bg-rose-950/40 border-rose-500/50 shadow-lg text-white' : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/[0.08] text-slate-300'} root-cause-tab" data-cause-id="${rc.id}">
              <div class="text-xs font-bold mb-1">${rc.title[lang] || rc.title.en}</div>
              <div class="text-[10px] font-mono text-rose-400">${rc.observed}</div>
            </div>
          `).join('')}
        </div>

        <!-- Active Root Cause Deep Dive Card -->
        <div class="glass-panel p-6 sm:p-8 border-rose-500/30 bg-[#090b10] rounded-2xl animate-fade-in">
          
          <div class="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-white/[0.08] gap-2">
            <div>
              <span class="text-xs font-mono text-rose-400 uppercase font-bold">${isArabic ? 'السبب الجذري النشط' : 'ACTIVE ROOT CAUSE'}</span>
              <h3 class="text-xl font-display font-bold text-white">${activeCause.title[lang] || activeCause.title.en}</h3>
            </div>
            <div class="flex items-center space-x-2 rtl:space-x-reverse font-mono text-xs text-slate-400">
              <span>${isArabic ? 'الاختبارات المرصودة:' : 'Observed Tests:'}</span>
              <span class="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">${activeCause.observed}</span>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            
            <div class="space-y-2">
              <div class="text-xs font-mono text-slate-400 uppercase tracking-wider font-semibold">
                ${isArabic ? '١. كيف يقع الخطأ؟' : '1. Mechanism of Failure'}
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">${activeCause.desc[lang] || activeCause.desc.en}</p>
            </div>

            <div class="space-y-2">
              <div class="text-xs font-mono text-rose-400 uppercase tracking-wider font-semibold">
                ${isArabic ? '٢. الأثر في بيئة الإنتاج' : '2. Production Risk'}
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">${activeCause.impact[lang] || activeCause.impact.en}</p>
            </div>

            <div class="space-y-2">
              <div class="text-xs font-mono text-emerald-400 uppercase tracking-wider font-semibold">
                ${isArabic ? '٣. العلاج الهندسي الموصى به' : '3. Recommended Architectural Fix'}
              </div>
              <p class="text-xs text-slate-300 leading-relaxed">${activeCause.fix[lang] || activeCause.fix.en}</p>
            </div>

          </div>

        </div>

      </section>
    `;

    container.querySelectorAll('.root-cause-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        sound.playClick();
        activeCauseId = tab.getAttribute('data-cause-id');
        render();
      });
    });
  }

  render();
}
