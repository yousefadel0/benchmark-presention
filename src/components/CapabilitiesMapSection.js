import { CATEGORIES } from '../data/benchmarkData.js';
import { sound } from '../audio/soundFX.js';

export function renderCapabilitiesMapSection(container, { lang = 'en', onSelectCapability, onOpenTestById }) {
  const isArabic = lang === 'ar';

  container.innerHTML = `
    <section id="section-capabilities" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 05</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'الأبعاد والقدرات المختبرة' : 'WHAT WE TESTED'}</span>
      </div>

      <!-- Headline -->
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-2">
            ${isArabic ? 'خريطة الأبعاد التقييمية' : 'Capability Dimensions Map'}
          </h2>
          <p class="text-base text-slate-400 max-w-2xl leading-relaxed">
            ${isArabic 
              ? 'تم اختبار 8 أبعاد تقنية دقيقة عبر 25 سيناريو مختلفاً. انقر على أي بطاقة لفحص الاختبارات المرتبطة.'
              : '8 distinct capability dimensions evaluated across 25 manual UI prompts. Click any card to inspect tested metrics.'}
          </p>
        </div>
        
        <div class="flex items-center space-x-3 rtl:space-x-reverse text-xs font-mono">
          <div class="flex items-center space-x-1.5 rtl:space-x-reverse"><span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span><span>${isArabic ? 'قوي (80-100%)' : 'Strong (80-100%)'}</span></div>
          <div class="flex items-center space-x-1.5 rtl:space-x-reverse"><span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span><span>${isArabic ? 'متوسط (70-79%)' : 'Moderate (70-79%)'}</span></div>
          <div class="flex items-center space-x-1.5 rtl:space-x-reverse"><span class="w-2.5 h-2.5 rounded-full bg-rose-400"></span><span>${isArabic ? 'هش (<70%)' : 'Fragile (<70%)'}</span></div>
        </div>
      </div>

      <!-- Capability Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        ${CATEGORIES.map((cap) => {
          const isPass = cap.score >= 80;
          const isMid = cap.score >= 70 && cap.score < 80;
          const colorClass = isPass ? 'text-emerald-400' : isMid ? 'text-amber-400' : 'text-rose-400';
          const bgBarClass = isPass ? 'bg-emerald-500' : isMid ? 'bg-amber-500' : 'bg-rose-500';
          const badgeClass = isPass ? 'badge-emerald' : isMid ? 'badge-amber' : 'badge-rose';

          return `
            <div class="glass-panel p-5 interactive-card cursor-pointer capability-card flex flex-col justify-between" data-cap-id="${cap.id}">
              
              <div>
                <div class="flex items-center justify-between mb-3">
                  <span class="text-xs font-mono font-bold ${colorClass}">${cap.score.toFixed(1)}%</span>
                  <span class="px-2 py-0.5 text-[10px] font-mono font-semibold rounded uppercase ${badgeClass}">
                    ${cap.status}
                  </span>
                </div>

                <div class="text-sm font-display font-bold text-white mb-1.5">${cap.name[lang] || cap.name.en}</div>
                <p class="text-xs text-slate-400 leading-relaxed mb-4">${cap.desc[lang] || cap.desc.en}</p>
              </div>

              <div>
                <!-- Score Bar -->
                <div class="w-full bg-white/[0.08] h-1.5 rounded-full overflow-hidden mb-3">
                  <div class="${bgBarClass} h-full rounded-full transition-all duration-1000" style="width: ${cap.score}%"></div>
                </div>

                <div class="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>${cap.testsCount} ${isArabic ? 'اختبارات' : 'tests'}</span>
                  <span class="text-emerald-400 flex items-center space-x-1 rtl:space-x-reverse">
                    <span>${isArabic ? 'استعراض' : 'Inspect'}</span>
                    <svg class="w-3 h-3 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                  </span>
                </div>
              </div>

            </div>
          `;
        }).join('')}
      </div>

    </section>
  `;

  container.querySelectorAll('.capability-card').forEach(card => {
    card.addEventListener('click', () => {
      sound.playClick();
      const capId = card.getAttribute('data-cap-id');
      const cap = CATEGORIES.find(c => c.id === capId);
      if (onSelectCapability && cap) onSelectCapability(cap);
    });
  });
}
