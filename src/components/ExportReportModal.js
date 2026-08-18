import { BENCHMARK_TESTS, CATEGORIES } from '../data/benchmarkData.js';
import { sound } from '../audio/soundFX.js';

export function renderExportReportModal(container, { lang = 'en', onClose }) {
  const isArabic = lang === 'ar';

  container.innerHTML = `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-fade-in" id="export-backdrop">
      <div class="glass-panel w-full max-w-2xl bg-[#090b10] border-white/[0.15] rounded-2xl overflow-hidden shadow-2xl">
        
        <!-- Header -->
        <div class="px-6 py-4 bg-[#0d1017] border-b border-white/[0.08] flex items-center justify-between">
          <div class="flex items-center space-x-2.5 rtl:space-x-reverse">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            <h3 class="text-base font-display font-bold text-white">
              ${isArabic ? 'تصدير تقرير التقييم التنفيذي' : 'Export Executive Benchmark Report'}
            </h3>
          </div>
          <button id="btn-close-export" class="text-slate-400 hover:text-white">&times;</button>
        </div>

        <!-- Content Body -->
        <div class="p-6 space-y-5 text-xs text-slate-300">
          
          <div class="p-4 rounded-xl bg-black/40 border border-white/[0.08] flex items-center justify-between">
            <div>
              <div class="font-bold text-white text-sm">MiniMax-M3 Manual UI Benchmark</div>
              <div class="font-mono text-slate-400 mt-0.5">25 Tests &bull; Raw: 449.5 / 601 pts &bull; 74.8% Aggregate</div>
            </div>
            <div class="text-2xl font-display font-bold text-emerald-400 font-mono">74.8%</div>
          </div>

          <div class="space-y-2">
            <div class="text-xs font-mono text-slate-400 uppercase font-semibold">
              ${isArabic ? 'تنسيقات التصدير المتاحة:' : 'Available Export Formats:'}
            </div>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button id="btn-download-json" class="p-3.5 rounded-xl bg-white/[0.03] hover:bg-emerald-500/10 border border-white/[0.08] hover:border-emerald-500/40 text-left rtl:text-right transition-all group">
                <div class="font-mono text-emerald-400 font-bold mb-1 flex items-center justify-between">
                  <span>Full Raw JSON Dataset</span>
                  <span class="text-xs">&darr;</span>
                </div>
                <div class="text-[11px] text-slate-400">All 25 tests, exact prompts, responses, and rubrics.</div>
              </button>

              <button id="btn-print-summary" class="p-3.5 rounded-xl bg-white/[0.03] hover:bg-emerald-500/10 border border-white/[0.08] hover:border-emerald-500/40 text-left rtl:text-right transition-all group">
                <div class="font-mono text-emerald-400 font-bold mb-1 flex items-center justify-between">
                  <span>Print / Save as PDF</span>
                  <span class="text-xs">&#128438;</span>
                </div>
                <div class="text-[11px] text-slate-400">Formatted executive summary for printing or PDF export.</div>
              </button>
            </div>
          </div>

          <div class="text-[11px] font-mono text-slate-400">
            ${isArabic ? 'جميع البيانات مرخصة للاستخدام الداخلي وتقييم بنية الذكاء الاصطناعي.' : 'All benchmark data formatted according to enterprise model evaluation lab standards.'}
          </div>

        </div>

        <!-- Footer -->
        <div class="px-6 py-3 bg-[#0d1017] border-t border-white/[0.08] flex justify-end">
          <button id="btn-close-export-foot" class="px-4 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 text-xs font-mono transition-colors">
            ${isArabic ? 'إغلاق' : 'Close'}
          </button>
        </div>

      </div>
    </div>
  `;

  // Close handlers
  document.getElementById('btn-close-export')?.addEventListener('click', onClose);
  document.getElementById('btn-close-export-foot')?.addEventListener('click', onClose);
  document.getElementById('export-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'export-backdrop') onClose();
  });

  // Download JSON handler
  document.getElementById('btn-download-json')?.addEventListener('click', () => {
    sound.playSuccess();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
      model: "MiniMax-M3",
      evaluationType: "Manual UI Benchmark",
      overallScore: 74.8,
      rawPoints: { achieved: 449.5, max: 601.0 },
      categories: CATEGORIES,
      tests: BENCHMARK_TESTS
    }, null, 2));

    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "minimax_m3_manual_benchmark_results.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  });

  // Print PDF handler
  document.getElementById('btn-print-summary')?.addEventListener('click', () => {
    sound.playClick();
    window.print();
  });
}
