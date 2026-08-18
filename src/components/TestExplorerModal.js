import { BENCHMARK_TESTS } from '../data/benchmarkData.js';
import { sound } from '../audio/soundFX.js';

export function renderTestExplorerModal(container, { lang = 'en', onClose }) {
  let selectedCategory = 'ALL';
  let selectedStatus = 'ALL';
  let searchQuery = '';
  let activeTestId = "01";
  const isArabic = lang === 'ar';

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

    container.innerHTML = `
      <div class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-fade-in" id="modal-backdrop">
        
        <div class="glass-panel w-full max-w-6xl h-[92vh] flex flex-col bg-[#090b10] border-white/[0.12] rounded-2xl overflow-hidden shadow-2xl relative" id="modal-container">
          
          <!-- Modal Header -->
          <div class="px-6 py-4 bg-[#0d1017] border-b border-white/[0.08] flex items-center justify-between">
            <div class="flex items-center space-x-3 rtl:space-x-reverse">
              <div class="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono font-bold text-sm">
                25
              </div>
              <div>
                <h3 class="text-base font-display font-bold text-white">
                  ${isArabic ? 'مستكشف الاختبارات الـ 25 بالتفصيل الكامل' : 'All 25 Benchmark Tests Deep Explorer'}
                </h3>
                <span class="text-xs font-mono text-slate-400">
                  ${isArabic ? 'الأسئلة الحقيقية، الردود، معايير التقييم، وتحليل الأسباب' : 'Exact prompts, raw outputs, rubrics, and failure telemetry'}
                </span>
              </div>
            </div>

            <!-- Close Button -->
            <button id="btn-close-modal" class="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white transition-colors" title="Close (Esc)">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          <!-- Filters & Search Toolbar -->
          <div class="p-4 bg-[#07080c] border-b border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
            
            <!-- Category Chips -->
            <div class="flex flex-wrap items-center gap-1.5 text-xs font-mono">
              ${['ALL', 'Reasoning', 'Coding', 'Knowledge', 'Arabic', 'Long Context', 'Instruction', 'Structured'].map(cat => `
                <button class="px-2.5 py-1 rounded-lg transition-all chip-cat ${selectedCategory === cat ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold' : 'bg-white/[0.03] text-slate-400 hover:text-white border border-white/[0.06]'}" data-cat="${cat}">
                  ${cat}
                </button>
              `).join('')}
            </div>

            <!-- Search & Status Filter -->
            <div class="flex items-center space-x-2 rtl:space-x-reverse w-full sm:w-auto">
              <input type="text" id="test-search-input" value="${searchQuery}" placeholder="${isArabic ? 'بحث في الاختبارات...' : 'Search prompt, finding...'}" class="px-3 py-1.5 text-xs font-mono rounded-lg bg-white/[0.04] border border-white/[0.08] text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 w-full sm:w-56" />

              <select id="test-status-select" class="px-2.5 py-1.5 text-xs font-mono rounded-lg bg-[#0d1017] border border-white/[0.08] text-slate-300 focus:outline-none">
                <option value="ALL" ${selectedStatus === 'ALL' ? 'selected' : ''}>All Status</option>
                <option value="Strong" ${selectedStatus === 'Strong' ? 'selected' : ''}>Pass / Strong (80-100%)</option>
                <option value="Moderate" ${selectedStatus === 'Moderate' ? 'selected' : ''}>Moderate (70-79%)</option>
                <option value="Weak" ${selectedStatus === 'Weak' ? 'selected' : ''}>Weak / Fail (<70%)</option>
              </select>
            </div>

          </div>

          <!-- Main Scrollable Body: Dual Column List + Detail View -->
          <div class="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
            
            <!-- Left: Test List (4 cols) -->
            <div class="lg:col-span-4 border-r rtl:border-l rtl:border-r-0 border-white/[0.06] overflow-y-auto p-3 space-y-2 max-h-full">
              <div class="text-[11px] font-mono text-slate-400 px-2 py-1 flex items-center justify-between">
                <span>${isArabic ? `عرض ${filteredTests.length} من 25` : `Showing ${filteredTests.length} of 25`}</span>
                <span>Avg: 74.8%</span>
              </div>

              ${filteredTests.map(t => {
                const isActive = activeTest && activeTest.id === t.id;
                const isPass = t.score >= 80;
                const isMid = t.score >= 70 && t.score < 80;
                const scoreColor = isPass ? 'text-emerald-400' : isMid ? 'text-amber-400' : 'text-rose-400';
                const statusBadge = isPass ? 'badge-emerald' : isMid ? 'badge-amber' : 'badge-rose';

                return `
                  <div class="p-3 rounded-xl cursor-pointer transition-all border ${isActive ? 'bg-emerald-950/30 border-emerald-500/40 shadow-md' : 'bg-white/[0.02] hover:bg-white/[0.05] border-white/[0.06]'} test-list-item" data-test-id="${t.id}">
                    <div class="flex items-center justify-between mb-1">
                      <div class="flex items-center space-x-1.5 rtl:space-x-reverse">
                        <span class="text-xs font-mono font-bold text-slate-400">#${t.id}</span>
                        <span class="px-1.5 py-0.2 text-[9px] font-mono rounded ${statusBadge}">${t.status}</span>
                      </div>
                      <span class="text-xs font-mono font-bold ${scoreColor}">${t.score.toFixed(1)}%</span>
                    </div>

                    <div class="text-xs font-bold text-white truncate mb-1">${t.title[lang] || t.title.en}</div>
                    <div class="text-[10px] text-slate-400 line-clamp-1">${t.category} &bull; ${t.rawScore} pts</div>
                  </div>
                `;
              }).join('')}
            </div>

            <!-- Right: Detailed 6-Dimension Inspector (8 cols) -->
            <div class="lg:col-span-8 overflow-y-auto p-6 bg-[#07080c]/60">
              ${activeTest ? `
                <div class="space-y-6 animate-fade-in">
                  
                  <!-- Title & Category Header -->
                  <div class="flex items-start justify-between pb-4 border-b border-white/[0.08]">
                    <div>
                      <div class="flex items-center space-x-2 rtl:space-x-reverse mb-1">
                        <span class="px-2.5 py-0.5 text-xs font-mono rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                          Test #${activeTest.id}
                        </span>
                        <span class="text-xs font-mono text-slate-400 uppercase">${activeTest.category}</span>
                        <span class="px-1.5 py-0.2 text-[10px] font-mono rounded bg-white/[0.06] text-slate-400">${activeTest.difficulty}</span>
                      </div>
                      <h4 class="text-xl font-display font-bold text-white">${activeTest.title[lang] || activeTest.title.en}</h4>
                    </div>

                    <div class="text-right rtl:text-left shrink-0">
                      <div class="text-3xl font-mono font-black ${activeTest.score >= 80 ? 'text-emerald-400' : activeTest.score >= 70 ? 'text-amber-400' : 'text-rose-400'}">
                        ${activeTest.score.toFixed(1)}%
                      </div>
                      <span class="text-[11px] font-mono text-slate-400">${isArabic ? 'النقاط:' : 'Points:'} ${activeTest.rawScore}</span>
                    </div>
                  </div>

                  <!-- WHAT, WHY, HOW 3-Grid -->
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div class="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1">
                      <strong class="text-cyan-400 uppercase font-mono text-[10px] block">${isArabic ? '١. ماذا اختبرنا؟ (WHAT)' : '1. WHAT WAS TESTED?'}</strong>
                      <p class="text-slate-300">${activeTest.what[lang] || activeTest.what.en}</p>
                    </div>
                    <div class="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1">
                      <strong class="text-purple-400 uppercase font-mono text-[10px] block">${isArabic ? '٢. لماذا يهم هذا الاختبار؟ (WHY)' : '2. WHY IT MATTERS?'}</strong>
                      <p class="text-slate-300">${activeTest.why[lang] || activeTest.why.en}</p>
                    </div>
                    <div class="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1">
                      <strong class="text-amber-400 uppercase font-mono text-[10px] block">${isArabic ? '٣. كيف تم الاختبار؟ (HOW)' : '3. HOW WE TESTED IT?'}</strong>
                      <p class="text-slate-300">${activeTest.how[lang] || activeTest.how.en}</p>
                    </div>
                  </div>

                  <!-- Actual Prompt Terminal Block (Transparent) -->
                  <div class="rounded-xl bg-black/80 border border-white/[0.1] overflow-hidden code-block-ltr">
                    <div class="px-4 py-2 bg-[#0d1017] border-b border-white/[0.08] flex items-center justify-between">
                      <span class="text-[11px] font-mono text-slate-400 flex items-center space-x-1.5">
                        <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
                        <span>ACTUAL TEST PROMPT USED</span>
                      </span>
                      <button id="btn-copy-prompt" class="text-[11px] font-mono text-slate-400 hover:text-emerald-300 transition-colors flex items-center space-x-1">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
                        <span id="copy-prompt-label">Copy Prompt</span>
                      </button>
                    </div>
                    <div class="p-4 font-mono text-xs text-slate-200 leading-relaxed overflow-x-auto whitespace-pre-wrap select-all">
${activeTest.actualPrompt}
                    </div>
                  </div>

                  <!-- Actual Model Response -->
                  <div class="rounded-xl bg-black/80 border border-white/[0.1] overflow-hidden">
                    <div class="px-4 py-2 bg-[#0d1017] border-b border-white/[0.08] flex items-center justify-between">
                      <span class="text-[11px] font-mono text-slate-400 flex items-center space-x-1.5 rtl:space-x-reverse">
                        <span class="w-2 h-2 rounded-full ${activeTest.score >= 80 ? 'bg-emerald-400' : 'bg-rose-400'}"></span>
                        <span>${isArabic ? 'استجابة النموذج الفعلية (As Produced)' : 'ACTUAL MINIMAX-M3 RESPONSE'}</span>
                      </span>
                      <span class="text-[10px] font-mono text-slate-500">Unedited verbatim</span>
                    </div>

                    <!-- Highlighted breaches if present -->
                    ${activeTest.highlightTokens && activeTest.highlightTokens.length > 0 ? `
                      <div class="p-3 bg-rose-950/20 border-b border-rose-500/20 flex flex-wrap gap-2">
                        ${activeTest.highlightTokens.map(tok => `
                          <span class="${tok.type === 'breach' ? 'token-breach-box' : 'token-pass-box'} text-xs font-mono">
                            ${tok.type === 'breach' ? '⚠️' : '✓'} ${tok.text} &bull; <span class="opacity-80">${tok.label}</span>
                          </span>
                        `).join('')}
                      </div>
                    ` : ''}

                    <div class="p-4 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto whitespace-pre-wrap code-block-ltr">
${activeTest.actualResponse}
                    </div>
                  </div>

                  <!-- Quantitative Scoring Rubric Table -->
                  <div class="p-4 rounded-xl bg-white/[0.02] border border-white/[0.08]">
                    <div class="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-3 flex items-center justify-between">
                      <span>${isArabic ? 'جدول معايير التقييم والنقاط (Scoring Rubric)' : 'QUANTITATIVE SCORING RUBRIC'}</span>
                      <span class="text-emerald-400 font-bold">${activeTest.rawScore} pts</span>
                    </div>
                    <div class="space-y-2 text-xs font-mono">
                      ${activeTest.rubric.map(r => `
                        <div class="p-2.5 rounded-lg bg-black/40 border border-white/[0.04] flex items-center justify-between">
                          <span class="text-slate-300">${r.criterion[lang] || r.criterion.en}</span>
                          <span class="text-emerald-400 font-bold ml-2 shrink-0">${r.points}</span>
                        </div>
                      `).join('')}
                    </div>
                  </div>

                  <!-- Findings, Impact, Fix 3-Column Box -->
                  <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div class="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20 space-y-1">
                      <strong class="text-emerald-400 font-mono text-[10px] uppercase block">${isArabic ? 'ماذا تعلمنا؟ (FINDING)' : 'KEY FINDING'}</strong>
                      <p class="text-slate-300">${activeTest.finding[lang] || activeTest.finding.en}</p>
                    </div>
                    <div class="p-4 rounded-xl bg-amber-950/20 border border-amber-500/20 space-y-1">
                      <strong class="text-amber-400 font-mono text-[10px] uppercase block">${isArabic ? 'الأثر في الإنتاج (IMPACT)' : 'PRODUCTION IMPACT'}</strong>
                      <p class="text-slate-300">${activeTest.productionImpact[lang] || activeTest.productionImpact.en}</p>
                    </div>
                    <div class="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 space-y-1">
                      <strong class="text-cyan-400 font-mono text-[10px] uppercase block">${isArabic ? 'الحل المقترح (FIX)' : 'RECOMMENDED FIX'}</strong>
                      <p class="text-slate-300">${activeTest.fix[lang] || activeTest.fix.en}</p>
                    </div>
                  </div>

                </div>
              ` : ''}
            </div>

          </div>

        </div>

      </div>
    `;

    // Attach listeners
    document.getElementById('btn-close-modal')?.addEventListener('click', () => {
      sound.playClick();
      if (onClose) onClose();
    });

    document.getElementById('modal-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') {
        sound.playClick();
        if (onClose) onClose();
      }
    });

    // Copy Prompt button
    document.getElementById('btn-copy-prompt')?.addEventListener('click', () => {
      if (activeTest) {
        sound.playSuccess();
        navigator.clipboard.writeText(activeTest.actualPrompt);
        const label = document.getElementById('copy-prompt-label');
        if (label) {
          label.textContent = '✓ Copied!';
          setTimeout(() => { if (label) label.textContent = 'Copy Prompt'; }, 2000);
        }
      }
    });

    // Category chips
    container.querySelectorAll('.chip-cat').forEach(chip => {
      chip.addEventListener('click', () => {
        sound.playClick();
        selectedCategory = chip.getAttribute('data-cat') || 'ALL';
        renderContent();
      });
    });

    // Status select
    const statusSelect = document.getElementById('test-status-select');
    if (statusSelect) {
      statusSelect.addEventListener('change', (e) => {
        sound.playClick();
        selectedStatus = e.target.value;
        renderContent();
      });
    }

    // Search input
    const searchInput = document.getElementById('test-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderContent();
        const inputRef = document.getElementById('test-search-input');
        if (inputRef) {
          inputRef.focus();
          inputRef.setSelectionRange(searchQuery.length, searchQuery.length);
        }
      });
    }

    // Test list select
    container.querySelectorAll('.test-list-item').forEach(item => {
      item.addEventListener('click', () => {
        sound.playClick();
        activeTestId = item.getAttribute('data-test-id');
        renderContent();
      });
    });
  }

  renderContent();

  return {
    selectTest: (id) => {
      activeTestId = id.toString().padStart(2, '0');
      renderContent();
    }
  };
}
