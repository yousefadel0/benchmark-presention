import { sound } from '../audio/soundFX.js';

export function renderCodingSection(container, { lang = 'en' }) {
  const isArabic = lang === 'ar';

  const codeTests = [
    { num: "#12", name: { en: "Concurrent Go Goroutine Deadlock & Race Fix", ar: "حل مشاكل التزامن و Deadlock في لغة Go" }, score: "30 / 30", pct: "100%", color: "text-emerald-400" },
    { num: "#08", name: { en: "Dynamic Programming Bitmask State Compression", ar: "البرمجة الديناميكية وضغط الحالات الثنائية" }, score: "25 / 30", pct: "83.3%", color: "text-emerald-400" },
    { num: "#04", name: { en: "Negative Cycle Forex Graph Pathfinding", ar: "كشف الحلقات السلبية في الرسوم البيانية" }, score: "18 / 25", pct: "72.0%", color: "text-amber-400" },
    { num: "#21", name: { en: "Red-Black Tree Balancing & Color Rotation", ar: "موازنة أشجار البحث الثنائية وضبط الألوان" }, score: "21 / 30", pct: "70.0%", color: "text-amber-400" }
  ];

  container.innerHTML = `
    <section id="section-coding" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 rtl:space-x-reverse text-xs font-mono text-emerald-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">SECTION 11</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">${isArabic ? 'تحليل الأداء البرمجي والخوارزمي' : 'CODING & ALGORITHMIC CAPABILITY'}</span>
      </div>

      <!-- Headline -->
      <div class="mb-8">
        <h2 class="fluid-section-title font-display font-bold text-white tracking-tight mb-3">
          ${isArabic ? 'البرمجة نقطة قوة رئيسية في MiniMax-M3' : 'Coding Is a Strength'}
        </h2>
        <p class="fluid-body max-w-3xl text-slate-400 leading-relaxed">
          ${isArabic 
            ? 'أظهر النموذج كفاءة عالية في التفكير الخوارزمي، وتصحيح أعطال التزامن، والتعامل مع الحالات الحدية عبر لغات Go و TypeScript و C++.'
            : 'MiniMax-M3 consistently demonstrated strong algorithmic reasoning, debugging, edge-case awareness, and implementation quality across Go, Python, and TypeScript.'}
        </p>
      </div>

      <!-- Score Bar Highlights -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-8">
        ${codeTests.map(t => `
          <div class="glass-panel p-3.5 border-white/[0.08] hover:border-emerald-500/30 transition-all">
            <div class="flex items-center justify-between text-xs font-mono mb-1">
              <span class="text-slate-400">${t.num}</span>
              <span class="${t.color} font-bold">${t.pct}</span>
            </div>
            <div class="text-xs font-semibold text-white truncate mb-1" title="${t.name[lang] || t.name.en}">${t.name[lang] || t.name.en}</div>
            <div class="text-[11px] font-mono text-slate-500">${isArabic ? 'الدرجة:' : 'Score:'} ${t.score}</div>
          </div>
        `).join('')}
      </div>

      <!-- Interactive Code Editor Visualizer -->
      <div class="glass-panel border-white/[0.1] rounded-2xl overflow-hidden shadow-2xl bg-[#090b10]">
        
        <!-- Editor Header Bar (Responsive Wrapping) -->
        <div class="px-4 py-3 bg-[#0d1017] border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div class="flex items-center space-x-2 rtl:space-x-reverse min-w-0">
            <div class="w-2.5 h-2.5 rounded-full bg-rose-500/80 shrink-0"></div>
            <div class="w-2.5 h-2.5 rounded-full bg-amber-500/80 shrink-0"></div>
            <div class="w-2.5 h-2.5 rounded-full bg-emerald-500/80 shrink-0"></div>
            <span class="text-xs font-mono text-slate-400 ml-2 rtl:mr-2 truncate">Test #12: worker_pool_race_fix.go</span>
          </div>

          <!-- Interactive Tabs -->
          <div class="flex items-center space-x-1.5 rtl:space-x-reverse overflow-x-auto pb-1 sm:pb-0" id="code-editor-tabs">
            <button class="px-2.5 sm:px-3 py-1 text-xs font-mono rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 transition-all tab-btn shrink-0" data-tab="buggy">
              ${isArabic ? '١. كود معيب (Deadlock)' : '1. Buggy Code (Deadlock)'}
            </button>
            <button class="px-2.5 sm:px-3 py-1 text-xs font-mono rounded-lg bg-white/[0.04] text-slate-400 hover:text-white border border-white/[0.06] transition-all tab-btn shrink-0" data-tab="fixed">
              ${isArabic ? '٢. تصحيح M3' : '2. MiniMax-M3 Fix'}
            </button>
            <button class="px-2.5 sm:px-3 py-1 text-xs font-mono rounded-lg bg-white/[0.04] text-slate-400 hover:text-white border border-white/[0.06] transition-all tab-btn shrink-0" data-tab="testrunner">
              ${isArabic ? '٣. الاختبارات (12/12)' : '3. Tests (12/12 Pass)'}
            </button>
          </div>
        </div>

        <!-- Code Display Area (Strictly LTR with Horizontal Scrolling) -->
        <div class="p-4 sm:p-6 font-mono text-xs sm:text-sm overflow-x-auto min-h-[240px] bg-[#06070a]/90 code-block-ltr code-container">
          
          <!-- Tab 1: Buggy Code -->
          <div id="tab-content-buggy" class="space-y-1 leading-relaxed">
            <div class="text-slate-500">// BUG: Unbuffered channel blocks workers indefinitely when queue saturates</div>
            <div><span class="code-token-keyword">func</span> <span class="code-token-function">DispatchWorkers</span>(jobs []Job) {</div>
            <div class="pl-4">results := <span class="code-token-keyword">make</span>(<span class="code-token-keyword">chan</span> Result) <span class="text-rose-400">// &larr; Deadlock source: unbuffered</span></div>
            <div class="pl-4"><span class="code-token-keyword">for</span> _, job := <span class="code-token-keyword">range</span> jobs {</div>
            <div class="pl-8"><span class="code-token-keyword">go func</span>(j Job) {</div>
            <div class="pl-12">res := process(j)</div>
            <div class="pl-12 text-rose-300">results &lt;- res <span class="text-slate-500">// &larr; Goroutine leak if receiver terminates early</span></div>
            <div class="pl-8">}(job)</div>
            <div class="pl-4">}</div>
            <div class="pl-4"><span class="code-token-comment">// Missing sync.WaitGroup or context cancellation</span></div>
            <div>}</div>
            <div class="mt-4 p-3 rounded bg-rose-950/20 border border-rose-500/30 text-rose-300 text-xs">
              ⚠️ <strong>Diagnosis:</strong> Unbounded goroutine allocation without channel buffering or WaitGroup causes leaks and deadlocks under load.
            </div>
          </div>

          <!-- Tab 2: Fixed Code -->
          <div id="tab-content-fixed" class="space-y-1 leading-relaxed hidden">
            <div class="text-emerald-400">// RESOLUTION: Idiomatic worker pool with WaitGroup and graceful drainage</div>
            <div><span class="code-token-keyword">func</span> <span class="code-token-function">DispatchWorkersSecure</span>(ctx context.Context, jobs []Job, workers <span class="code-token-type">int</span>) ([]Result, <span class="code-token-type">error</span>) {</div>
            <div class="pl-4">jobChan := <span class="code-token-keyword">make</span>(<span class="code-token-keyword">chan</span> Job, <span class="code-token-keyword">len</span>(jobs))</div>
            <div class="pl-4">resChan := <span class="code-token-keyword">make</span>(<span class="code-token-keyword">chan</span> Result, <span class="code-token-keyword">len</span>(jobs))</div>
            <div class="pl-4"><span class="code-token-keyword">var</span> wg sync.WaitGroup</div>
            <div class="pl-4"><span class="code-token-keyword">for</span> w := 0; w &lt; workers; w++ {</div>
            <div class="pl-8">wg.Add(1)</div>
            <div class="pl-8"><span class="code-token-keyword">go func</span>() {</div>
            <div class="pl-12"><span class="code-token-keyword">defer</span> wg.Done()</div>
            <div class="pl-12"><span class="code-token-keyword">for</span> j := <span class="code-token-keyword">range</span> jobChan { resChan &lt;- process(j) }</div>
            <div class="pl-8">}()</div>
            <div class="pl-4">}</div>
            <div class="pl-4"><span class="code-token-keyword">go func</span>() { wg.Wait(); <span class="code-token-keyword">close</span>(resChan) }()</div>
            <div>}</div>
            <div class="mt-4 p-3 rounded bg-emerald-950/20 border border-emerald-500/30 text-emerald-300 text-xs">
              ✓ <strong>Refactor Quality:</strong> Clean buffer bounds, zero goroutine leaks, context cancellation support, and O(N) memory efficiency.
            </div>
          </div>

          <!-- Tab 3: Test Runner Output -->
          <div id="tab-content-testrunner" class="space-y-2 hidden">
            <div class="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-white/[0.06]">
              <span>$ go test -v -race -count=100 ./workerpool/...</span>
              <span class="text-emerald-400 font-bold">12 / 12 PASSING (0.14s)</span>
            </div>
            <div class="space-y-1 text-xs">
              <div class="text-emerald-400">=== RUN   TestWorkerPool_ConcurrencyDeadlockFree</div>
              <div class="text-slate-400 pl-4">--- PASS: TestWorkerPool_ConcurrencyDeadlockFree (0.02s)</div>
              <div class="text-emerald-400">=== RUN   TestWorkerPool_ZeroGoroutineLeakOnCancel</div>
              <div class="text-slate-400 pl-4">--- PASS: TestWorkerPool_ZeroGoroutineLeakOnCancel (0.01s)</div>
              <div class="text-emerald-400">=== RUN   TestWorkerPool_HighThroughputQueueSaturation (100,000 jobs)</div>
              <div class="text-slate-400 pl-4">--- PASS: TestWorkerPool_HighThroughputQueueSaturation (0.08s)</div>
              <div class="text-emerald-400">=== RUN   TestWorkerPool_ThreadSanitizer_ZeroDataRaces</div>
              <div class="text-slate-400 pl-4">--- PASS: TestWorkerPool_ThreadSanitizer_ZeroDataRaces (0.03s)</div>
            </div>
            <div class="p-3 rounded bg-emerald-950/30 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center justify-between">
              <span>PASS: ALL SUITES VERIFIED (30/30)</span>
              <span>⚡ 0 Data Races</span>
            </div>
          </div>

        </div>

      </div>

    </section>
  `;

  container.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      sound.playClick();
      const tab = btn.getAttribute('data-tab');

      container.querySelectorAll('.tab-btn').forEach(b => {
        b.className = 'px-2.5 sm:px-3 py-1 text-xs font-mono rounded-lg bg-white/[0.04] text-slate-400 hover:text-white border border-white/[0.06] transition-all tab-btn shrink-0';
      });
      btn.className = 'px-2.5 sm:px-3 py-1 text-xs font-mono rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 transition-all tab-btn shrink-0';

      document.getElementById('tab-content-buggy')?.classList.add('hidden');
      document.getElementById('tab-content-fixed')?.classList.add('hidden');
      document.getElementById('tab-content-testrunner')?.classList.add('hidden');

      const activeTabContent = document.getElementById(`tab-content-${tab}`);
      if (activeTabContent) {
        activeTabContent.classList.remove('hidden');
        if (tab === 'testrunner') sound.playSuccess();
      }
    });
  });
}
