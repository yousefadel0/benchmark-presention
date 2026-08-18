import { BENCHMARK_TESTS, CAPABILITY_MATRIX_COLUMNS } from '../data/benchmarkData.js';
import { sound } from '../audio/soundFX.js';

export function renderTestMapSection(container, { lang = 'en', onOpenTestById }) {
  const isArabic = lang === 'ar';

  container.innerHTML = `
    <section id="section-test-map" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06] pb-24">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 29</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'مصفوفة الـ 25 اختباراً الشاملة' : 'ALL 25 TESTS CAPABILITY MATRIX'}</span>
      </div>

      <!-- Headline -->
      <div class="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-2">
            ${isArabic ? 'مصفوفة نتائج الاختبارات الـ 25' : 'The Complete 25-Test Matrix'}
          </h2>
          <p class="text-base text-slate-400 max-w-2xl leading-relaxed">
            ${isArabic 
              ? 'نظرة شمولية على جميع حالات الاختبار والأبعاد التي شملتها. انقر على أي اختبار لفتح بطاقة الفحص التفصيلية.'
              : 'A transparent cross-dimensional view of all 25 benchmark tests. Click any test row to inspect full prompts, responses, rubrics, and failure telemetry.'}
          </p>
        </div>

        <div class="flex items-center space-x-3 rtl:space-x-reverse text-xs font-mono">
          <div class="flex items-center space-x-1.5 rtl:space-x-reverse"><span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span><span>Pass (80-100%)</span></div>
          <div class="flex items-center space-x-1.5 rtl:space-x-reverse"><span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span><span>Partial (70-79%)</span></div>
          <div class="flex items-center space-x-1.5 rtl:space-x-reverse"><span class="w-2.5 h-2.5 rounded-full bg-rose-400"></span><span>Fail (<70%)</span></div>
        </div>
      </div>

      <!-- Interactive 25-Row Matrix Table -->
      <div class="glass-panel overflow-hidden border-white/[0.08] bg-[#090b10] rounded-2xl">
        <div class="overflow-x-auto max-h-[600px] overflow-y-auto">
          <table class="w-full text-xs font-mono text-left rtl:text-right border-collapse">
            
            <thead class="sticky top-0 bg-[#0d1017] border-b border-white/[0.08] text-slate-400 text-[11px] uppercase tracking-wider z-10">
              <tr>
                <th class="p-3.5 pl-4 font-bold text-white">${isArabic ? 'الاختبار' : 'Test #'}</th>
                <th class="p-3.5">${isArabic ? 'عنوان الاختبار والفئة' : 'Title & Domain'}</th>
                <th class="p-3.5 text-center">${isArabic ? 'الدرجة' : 'Score'}</th>
                <th class="p-3.5 text-center">${isArabic ? 'النقاط' : 'Points'}</th>
                ${CAPABILITY_MATRIX_COLUMNS.map(col => `
                  <th class="p-3.5 text-center hidden md:table-cell">${col.label[lang] || col.label.en}</th>
                `).join('')}
                <th class="p-3.5 text-right rtl:text-left pr-4">${isArabic ? 'التفاصيل' : 'Action'}</th>
              </tr>
            </thead>

            <tbody class="divide-y divide-white/[0.04] text-slate-300">
              ${BENCHMARK_TESTS.map(t => {
                const isPass = t.score >= 80;
                const isMid = t.score >= 70 && t.score < 80;
                const scoreColor = isPass ? 'text-emerald-400' : isMid ? 'text-amber-400' : 'text-rose-400';
                const badgeClass = isPass ? 'badge-emerald' : isMid ? 'badge-amber' : 'badge-rose';

                return `
                  <tr class="hover:bg-white/[0.04] transition-colors cursor-pointer matrix-test-row" data-test-id="${t.id}">
                    <td class="p-3.5 pl-4 font-bold text-white">#${t.id}</td>
                    <td class="p-3.5 max-w-xs sm:max-w-md">
                      <div class="font-bold text-white truncate">${t.title[lang] || t.title.en}</div>
                      <div class="text-[10px] text-slate-500">${t.category} &bull; ${t.difficulty}</div>
                    </td>
                    <td class="p-3.5 text-center font-bold ${scoreColor}">${t.score.toFixed(1)}%</td>
                    <td class="p-3.5 text-center text-slate-400 font-mono text-[11px]">${t.rawScore}</td>
                    
                    ${CAPABILITY_MATRIX_COLUMNS.map(col => {
                      const hasCap = t.capabilities?.includes(col.id);
                      return `
                        <td class="p-3.5 text-center hidden md:table-cell">
                          ${hasCap ? `
                            <span class="inline-block w-2.5 h-2.5 rounded-full ${isPass ? 'bg-emerald-400' : isMid ? 'bg-amber-400' : 'bg-rose-400'} shadow-[0_0_8px_rgba(16,185,129,0.3)]"></span>
                          ` : '<span class="text-slate-700">&bull;</span>'}
                        </td>
                      `;
                    }).join('')}

                    <td class="p-3.5 text-right rtl:text-left pr-4">
                      <span class="px-2 py-1 rounded bg-white/[0.04] hover:bg-emerald-500/20 text-slate-300 hover:text-emerald-300 border border-white/[0.08] transition-all text-[11px]">
                        ${isArabic ? 'فحص' : 'Inspect'} &rarr;
                      </span>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>

          </table>
        </div>
      </div>

    </section>
  `;

  container.querySelectorAll('.matrix-test-row').forEach(row => {
    row.addEventListener('click', () => {
      sound.playModalOpen();
      const testId = row.getAttribute('data-test-id');
      if (onOpenTestById) onOpenTestById(testId);
    });
  });
}
