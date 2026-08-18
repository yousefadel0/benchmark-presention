import { BENCHMARK_TESTS } from '../data/benchmarkData.js';
import { sound } from '../audio/soundFX.js';

export function renderTestExplorerModal(container, { lang = 'en', onClose }) {
  let selectedCategory = 'ALL';
  let selectedStatus = 'ALL';
  let searchQuery = '';
  let activeTestId = "01";
  let mobileView = 'list'; // 'list' | 'detail'
  const isArabic = lang === 'ar';

  // Lock body scroll
  const prevBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';

  function renderContent() {
    const filteredTests = BENCHMARK_TESTS.filter(t => {
      const matchCat = selectedCategory === 'ALL' || t.category.toLowerCase().includes(selectedCategory.toLowerCase());
      const matchStat = selectedStatus === 'ALL' || t.status === selectedStatus;
      const matchSearch = searchQuery === '' || 
        (t.title[lang] || t.title.en).toLowerCase().includes(searchQuery.toLowerCase()) || 
        (t.what[lang] || t.what.en).toLowerCase().includes(searchQuery.toLowerCase()) ||
        (t.finding[lang] || t.finding.en).toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.num.toString().includes(searchQuery);
      return matchCat && matchStat && matchSearch;
    });

    const activeTest = BENCHMARK_TESTS.find(t => t.id === activeTestId || t.num.toString() === activeTestId) || BENCHMARK_TESTS[0];

    const isPass = activeTest.score >= 80;
    const isMid = activeTest.score >= 70 && activeTest.score < 80;
    const scoreColor = isPass ? 'text-emerald-400' : isMid ? 'text-amber-400' : 'text-rose-400';
    const statusBadge = isPass ? 'badge-emerald' : isMid ? 'badge-amber' : 'badge-rose';

    container.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 lg:p-6 bg-black/85 backdrop-blur-xl animate-fade-in" id="modal-backdrop">
        
        <div class="glass-panel w-full max-w-6xl h-[94vh] h-[94dvh] flex flex-col bg-[#090b10] border-white/[0.12] rounded-2xl overflow-hidden shadow-2xl relative" id="modal-container">
          
          <!-- Modal Header -->
          <div class="px-4 sm:px-6 py-3.5 bg-[#0d1017] border-b border-white/[0.08] flex items-center justify-between gap-3 shrink-0">
            <div class="flex items-center space-x-3 rtl:space-x-reverse min-w-0">
              <div class="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono font-bold text-sm shrink-0">
                25
              </div>
              <div class="min-w-0">
                <h3 class="text-sm sm:text-base font-display font-bold text-white truncate">
                  ${isArabic ? 'مستكشف الاختبارات الـ 25 بالتفصيل الكامل' : 'All 25 Benchmark Tests Deep Explorer'}
                </h3>
                <span class="text-[11px] sm:text-xs font-mono text-slate-400 hidden sm:block truncate">
                  ${isArabic ? 'الأسئلة الحقيقية، الردود، معايير التقييم، وتحليل الأسباب' : 'Exact prompts, raw outputs, rubrics, and failure telemetry'}
                </span>
              </div>
            </div>

            <!-- Close & Mobile Switcher -->
            <div class="flex items-center space-x-2 rtl:space-x-reverse shrink-0">
              <button id="btn-close-modal" class="touch-target p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white transition-colors" title="Close (Esc)">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
          </div>

          <!-- Filters & Search Toolbar -->
          <div class="p-3 sm:p-4 bg-[#07080c] border-b border-white/[0.06] flex flex-wrap items-center justify-between gap-2.5 shrink-0">
            
            <!-- Category Chips -->
            <div class="flex flex-wrap items-center gap-1 sm:gap-1.5 text-xs font-mono overflow-x-auto max-w-full pb-1 sm:pb-0">
              ${['ALL', 'Reasoning', 'Coding', 'Knowledge', 'Arabic', 'Long Context', 'Instruction', 'Structured'].map(cat => `
                <button class="px-2 sm:px-2.5 py-1 rounded-lg transition-all chip-cat shrink-0 ${selectedCategory === cat ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold' : 'bg-white/[0.03] text-slate-400 hover:text-white border border-white/[0.06]'}" data-cat="${cat}">
                  ${cat}
                </button>
              `).join('')}
            </div>

            <!-- Search & Status Filter -->
            <div class="flex items-center space-x-2 rtl:space-x-reverse w-full sm:w-auto">
              <input type="text" id="test-search-input" value="${searchQuery}" placeholder="${isArabic ? 'بحث في الاختبارات...' : 'Search test prompt...'}" class="px-3 py-1.5 text-xs font-mono rounded-lg bg-white/[0.04] border border-white/[0.08] text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 flex-1 sm:w-52" />

              <select id="test-status-select" class="px-2.5 py-1.5 text-xs font-mono rounded-lg bg-[#0d1017] border border-white/[0.08] text-slate-300 focus:outline-none shrink-0">
                <option value="ALL" ${selectedStatus === 'ALL' ? 'selected' : ''}>All Status</option>
                <option value="Strong" ${selectedStatus === 'Strong' ? 'selected' : ''}>Pass (80-100%)</option>
                <option value="Moderate" ${selectedStatus === 'Moderate' ? 'selected' : ''}>Moderate (70-79%)</option>
                <option value="Weak" ${selectedStatus === 'Weak' ? 'selected' : ''}>Fail (&lt;70%)</option>
              </select>
            </div>

          </div>

          <!-- Main Scrollable Body: Dual Column Desktop / Switchable Mobile -->
          <div class="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden min-h-0">
            
            <!-- Left: Test List (4 cols on lg, switchable on mobile) -->
            <div class="lg:col-span-4 border-r rtl:border-l rtl:border-r-0 border-white/[0.06] overflow-y-auto p-3 space-y-2 max-h-full ${mobileView === 'detail' ? 'hidden lg:block' : 'block'}">
              <div class="text-[11px] font-mono text-slate-400 px-2 py-1 flex items-center justify-between">
                <span>${isArabic ? `عرض ${filteredTests.length} من 25` : `Showing ${filteredTests.length} of 25`}</span>
                <span>Avg: 74.8%</span>
              </div>

              ${filteredTests.map(t => {
                const isActive = activeTest && activeTest.id === t.id;
                const isTScorePass = t.score >= 80;
                const isTScoreMid = t.score >= 70 && t.score < 80;
                const tScoreColor = isTScorePass ? 'text-emerald-400' : isTScoreMid ? 'text-amber-400' : 'text-rose-400';
                const tStatusBadge = isTScorePass ? 'badge-emerald' : isTScoreMid ? 'badge-amber' : 'badge-rose';

                return `
                  <div class="p-3 rounded-xl cursor-pointer transition-all border ${isActive ? 'bg-emerald-950/30 border-emerald-500/40 shadow-md' : 'bg-white/[0.02] hover:bg-white/[0.05] border-white/[0.06]'} test-list-item" data-test-id="${t.id}">
                    <div class="flex items-center justify-between mb-1">
                      <div class="flex items-center space-x-1.5 rtl:space-x-reverse">
                        <span class="text-xs font-mono font-bold text-slate-400">#${t.id}</span>
                        <span class="px-1.5 py-0.2 text-[9px] font-mono rounded ${tStatusBadge}">${t.status}</span>
                      </div>
                      <span class="text-xs font-mono font-bold ${tScoreColor}">${t.score}%</span>
                    </div>
                    <div class="text-xs font-bold text-white leading-snug line-clamp-1 mb-1">${t.title[lang] || t.title.en}</div>
                    <div class="text-[11px] text-slate-400 line-clamp-1">${t.finding[lang] || t.finding.en}</div>
                  </div>
                `;
              }).join('')}
            </div>

            <!-- Right: Test Full Details (8 cols on lg, switchable on mobile) -->
            <div class="lg:col-span-8 overflow-y-auto p-4 sm:p-6 space-y-6 max-h-full ${mobileView === 'list' ? 'hidden lg:block' : 'block'}">
              
              <!-- Mobile Back to List Button -->
              <div class="lg:hidden flex items-center justify-between pb-3 border-b border-white/[0.08]">
                <button id="btn-back-to-list" class="touch-target flex items-center space-x-1.5 rtl:space-x-reverse text-xs font-mono text-emerald-400 hover:text-emerald-300 font-semibold">
                  <svg class="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7"></path></svg>
                  <span>${isArabic ? '← العودة لقائمة الاختبارات' : '← Back to Test List'}</span>
                </button>
                <span class="text-xs font-mono text-slate-400">Test #${activeTest.id}</span>
              </div>

              <!-- Header Overview -->
              <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-white/[0.08]">
                <div>
                  <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-slate-400 mb-1">
                    <span class="text-emerald-400 font-bold">TEST #${activeTest.id}</span>
                    <span>&bull;</span>
                    <span class="uppercase">${activeTest.category}</span>
                  </div>
                  <h2 class="text-lg sm:text-xl font-display font-bold text-white leading-snug">
                    ${activeTest.title[lang] || activeTest.title.en}
                  </h2>
                </div>

                <div class="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 shrink-0">
                  <div class="text-2xl font-mono font-bold ${scoreColor}">${activeTest.score}%</div>
                  <span class="px-2.5 py-0.5 rounded text-xs font-mono font-semibold ${statusBadge}">${activeTest.status}</span>
                </div>
              </div>

              <!-- 4-Pillar Transparent Breakdown -->
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div class="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <span class="text-[10px] font-mono text-emerald-400 uppercase font-bold block mb-1">1. WHAT WE TESTED</span>
                  <p class="text-xs text-slate-300 leading-relaxed">${activeTest.what[lang] || activeTest.what.en}</p>
                </div>
                <div class="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <span class="text-[10px] font-mono text-cyan-400 uppercase font-bold block mb-1">2. WHY IT MATTERS</span>
                  <p class="text-xs text-slate-300 leading-relaxed">${activeTest.why[lang] || activeTest.why.en}</p>
                </div>
                <div class="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <span class="text-[10px] font-mono text-amber-400 uppercase font-bold block mb-1">3. METHOD / HOW</span>
                  <p class="text-xs text-slate-300 leading-relaxed">${activeTest.how[lang] || activeTest.how.en}</p>
                </div>
              </div>

              <!-- Actual Test Prompt Block -->
              <div class="space-y-2">
                <div class="flex items-center justify-between text-xs font-mono">
                  <span class="text-slate-400 uppercase font-semibold">${isArabic ? 'نص السؤال / الطلب الفعلي الموجه للنموذج:' : 'ACTUAL EXECUTED PROMPT:'}</span>
                  <button id="btn-copy-prompt" class="px-2.5 py-1 rounded bg-white/[0.05] hover:bg-white/[0.1] text-emerald-300 text-[11px] font-mono transition-all flex items-center space-x-1 rtl:space-x-reverse">
                    <span>📋</span>
                    <span>${isArabic ? 'نسخ السؤال' : 'Copy Prompt'}</span>
                  </button>
                </div>
                <div class="code-container bg-[#07090e] border border-white/[0.08] p-4 rounded-xl">
                  <pre class="font-mono text-xs text-slate-200 leading-relaxed whitespace-pre-wrap selection:bg-emerald-500/30" id="prompt-code-block">${activeTest.prompt}</pre>
                </div>
              </div>

              <!-- Observed Result & Token Breaches -->
              <div class="space-y-3 p-4 rounded-xl ${activeTest.failureDetail ? 'bg-rose-950/15 border border-rose-500/30' : 'bg-emerald-950/15 border border-emerald-500/30'}">
                <div class="flex items-center justify-between text-xs font-mono">
                  <span class="font-bold uppercase ${activeTest.failureDetail ? 'text-rose-400' : 'text-emerald-400'}">
                    ${activeTest.failureDetail ? (isArabic ? '⚠️ النتيجة المرصودة ومواضع الخلل:' : '⚠️ OBSERVED BEHAVIOR & FAILURE TELEMETRY:') : (isArabic ? '✓ النتيجة المرصودة (مطابقة 100%):' : '✓ OBSERVED BEHAVIOR (100% PASS):')}
                  </span>
                </div>
                <p class="text-xs text-slate-200 leading-relaxed">${activeTest.finding[lang] || activeTest.finding.en}</p>

                ${activeTest.failureDetail ? `
                  <div class="p-3 rounded-lg bg-black/50 border border-rose-500/20 text-xs font-mono text-rose-300 space-y-1">
                    <div class="text-[10px] text-slate-400 uppercase">SPECIFIC TOKEN / CONSTRAINT BREACH:</div>
                    <div class="font-bold">${activeTest.failureDetail}</div>
                  </div>
                ` : ''}
              </div>

              <!-- Evaluation Rubric Breakdown -->
              ${activeTest.rubric ? `
                <div class="space-y-2">
                  <span class="text-xs font-mono text-slate-400 uppercase font-semibold">${isArabic ? 'معايير التقييم والدرجات المرصودة:' : 'SCORING RUBRIC CRITERIA:'}</span>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    ${activeTest.rubric.map(r => `
                      <div class="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.06] flex items-center justify-between text-xs font-mono">
                        <span class="text-slate-300">${r.criterion}</span>
                        <span class="font-bold ${r.awarded === r.max ? 'text-emerald-400' : 'text-amber-400'}">${r.awarded} / ${r.max} pts</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <!-- Recommended Production Fix -->
              ${activeTest.recommendedFix ? `
                <div class="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/30 space-y-1.5">
                  <span class="text-[10px] font-mono text-cyan-400 uppercase font-bold">${isArabic ? 'الحل الهندسي المقترح للإنتاج:' : 'RECOMMENDED PRODUCTION ARCHITECTURAL FIX:'}</span>
                  <p class="text-xs text-slate-200 leading-relaxed">${activeTest.recommendedFix[lang] || activeTest.recommendedFix.en}</p>
                </div>
              ` : ''}

            </div>

          </div>

        </div>

      </div>
    `;

    // Attach event listeners
    document.getElementById('btn-close-modal')?.addEventListener('click', () => {
      sound.playClick();
      document.body.style.overflow = prevBodyOverflow;
      if (onClose) onClose();
    });

    document.getElementById('modal-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') {
        sound.playClick();
        document.body.style.overflow = prevBodyOverflow;
        if (onClose) onClose();
      }
    });

    document.getElementById('btn-back-to-list')?.addEventListener('click', () => {
      sound.playClick();
      mobileView = 'list';
      renderContent();
    });

    document.querySelectorAll('.chip-cat').forEach(chip => {
      chip.addEventListener('click', () => {
        sound.playClick();
        selectedCategory = chip.getAttribute('data-cat');
        renderContent();
      });
    });

    document.getElementById('test-search-input')?.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderContent();
      const input = document.getElementById('test-search-input');
      if (input) {
        input.focus();
        input.selectionStart = input.selectionEnd = searchQuery.length;
      }
    });

    document.getElementById('test-status-select')?.addEventListener('change', (e) => {
      sound.playClick();
      selectedStatus = e.target.value;
      renderContent();
    });

    document.querySelectorAll('.test-list-item').forEach(item => {
      item.addEventListener('click', () => {
        sound.playClick();
        activeTestId = item.getAttribute('data-test-id');
        mobileView = 'detail';
        renderContent();
      });
    });

    document.getElementById('btn-copy-prompt')?.addEventListener('click', () => {
      const promptText = activeTest.prompt;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(promptText).then(() => {
          sound.playSuccess();
          const btn = document.getElementById('btn-copy-prompt');
          if (btn) btn.innerHTML = `<span>✓</span><span>${isArabic ? 'تم النسخ!' : 'Copied!'}</span>`;
          setTimeout(() => {
            if (btn) btn.innerHTML = `<span>📋</span><span>${isArabic ? 'نسخ السؤال' : 'Copy Prompt'}</span>`;
          }, 2000);
        });
      }
    });
  }

  // Escape key handler
  const escapeHandler = (e) => {
    if (e.key === 'Escape') {
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener('keydown', escapeHandler);
      if (onClose) onClose();
    }
  };
  window.addEventListener('keydown', escapeHandler);

  renderContent();
}
