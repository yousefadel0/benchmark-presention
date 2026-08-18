import { sound } from '../audio/soundFX.js';

export function renderTheRealProblemSection(container) {
  container.innerHTML = `
    <section id="section-problem" class="presentation-slide max-w-7xl mx-auto border-t border-white/[0.06]">
      
      <!-- Section Tag -->
      <div class="flex items-center space-x-2 text-xs font-mono text-cyan-400 mb-3">
        <span class="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">SECTION 15</span>
        <span class="text-slate-500">&bull;</span>
        <span class="text-slate-400">THE ARCHITECTURAL PARADIGM SHIFT</span>
      </div>

      <!-- Headline -->
      <div class="mb-10 text-center max-w-3xl mx-auto">
        <h2 class="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight leading-tight mb-3">
          The Model Isn't the Whole System.
        </h2>
        <p class="text-base sm:text-lg text-slate-300 leading-relaxed">
          The benchmark proves that raw model capability is already remarkably high (74.8 baseline). The path to production reliability is not waiting for a mythical perfect model, but engineering a validation system around it.
        </p>
      </div>

      <!-- Before vs After Paradigm Diagram -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10 max-w-5xl mx-auto">
        
        <!-- Left: Naive Single-Shot Pattern (Fragile) -->
        <div class="glass-panel p-6 sm:p-8 border-rose-500/30 bg-rose-950/10 rounded-2xl flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-6">
              <span class="text-xs font-mono font-bold text-rose-400 uppercase">Naive Paradigm (Single-Shot)</span>
              <span class="px-2 py-0.5 text-[10px] font-mono rounded bg-rose-500/20 text-rose-300 font-bold">Unstable in Prod</span>
            </div>

            <!-- Pipeline Visual -->
            <div class="space-y-3 font-mono text-xs mb-6">
              <div class="p-3 rounded-lg bg-black/40 border border-white/[0.08] text-center text-slate-300">
                1. User / App Client
              </div>
              <div class="text-center text-slate-500">&darr;</div>
              <div class="p-3 rounded-lg bg-slate-900 border border-slate-700 text-center text-white font-bold">
                2. MiniMax-M3 (Raw Generation)
              </div>
              <div class="text-center text-rose-400 font-bold">&darr; (Constraint Drift &ne; Checked)</div>
              <div class="p-3 rounded-lg bg-rose-950/40 border border-rose-500/40 text-center text-rose-300">
                3. Direct Output &bull; Risk: 25.2% Failure Rate
              </div>
            </div>
          </div>

          <p class="text-xs text-slate-400">
            ❌ Assumes the model will self-count words, backtrack logic conflicts, and never hallucinate numbers.
          </p>
        </div>

        <!-- Right: Engineered Agentic System (Robust) -->
        <div class="glass-panel p-6 sm:p-8 border-emerald-500/40 bg-emerald-950/15 rounded-2xl flex flex-col justify-between shadow-[0_0_40px_rgba(16,185,129,0.15)]">
          <div>
            <div class="flex items-center justify-between mb-6">
              <span class="text-xs font-mono font-bold text-emerald-400 uppercase">Engineered Paradigm (Validated)</span>
              <span class="px-2 py-0.5 text-[10px] font-mono rounded bg-emerald-500/20 text-emerald-300 font-bold">Production Ready</span>
            </div>

            <!-- Pipeline Visual -->
            <div class="space-y-2.5 font-mono text-xs mb-6">
              <div class="p-2.5 rounded-lg bg-black/40 border border-white/[0.08] text-center text-slate-300">
                1. User Client &rarr; <span class="text-cyan-400 font-bold">Task Analyzer</span>
              </div>
              <div class="text-center text-emerald-400">&darr; (Structured Constraints)</div>
              <div class="p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-center text-white font-bold">
                2. MiniMax-M3 Inference Core
              </div>
              <div class="text-center text-emerald-400">&darr;</div>
              <div class="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-center text-emerald-300 font-bold">
                3. Deterministic Validation Suite + Retry Loop
              </div>
              <div class="text-center text-emerald-400">&darr; (100% Invariants Verified)</div>
              <div class="p-2.5 rounded-lg bg-emerald-500/20 border border-emerald-500/50 text-center text-emerald-200 font-bold">
                4. Verified Production Response &bull; ~96%+ Reliability
              </div>
            </div>
          </div>

          <p class="text-xs text-slate-300">
            ✓ Delegates formal validation, token counting, and test execution to deterministic code.
          </p>
        </div>

      </div>

    </section>
  `;
}
