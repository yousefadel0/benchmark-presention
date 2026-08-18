import { sound } from '../audio/soundFX.js';

export function renderHeroSection(container, { lang = 'en', onOpenPresentation, onOpenTestExplorer }) {
  const isArabic = lang === 'ar';

  container.innerHTML = `
    <section id="section-cover" class="relative min-h-[92vh] min-h-[92dvh] flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 pt-24 pb-16 overflow-hidden">
      
      <!-- Interactive Neural Canvas Background -->
      <canvas id="hero-neural-canvas" class="absolute inset-0 w-full h-full pointer-events-auto opacity-70 z-0"></canvas>
      
      <!-- Gradient Overlays -->
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-[#06070a]/60 to-[#06070a] pointer-events-none z-10"></div>
      <div class="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(600px,90vw)] h-[min(300px,50vw)] bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none z-10"></div>

      <!-- Main Content Block -->
      <div class="relative z-20 max-w-5xl mx-auto text-center flex flex-col items-center w-full">
        
        <!-- Lab Header Pill -->
        <div class="inline-flex items-center space-x-2 rtl:space-x-reverse px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] backdrop-blur-md mb-6 hover:border-emerald-500/40 transition-all cursor-default max-w-full">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping shrink-0"></span>
          <span class="w-2 h-2 rounded-full bg-emerald-400 -ml-3 rtl:-mr-3 rtl:ml-0 shrink-0"></span>
          <span class="text-[11px] sm:text-xs font-mono tracking-wider text-slate-300 uppercase truncate">
            ${isArabic ? 'مختبر تقييم نماذج الذكاء الاصطناعي • تقرير فني شامل' : 'AI Model Evaluation Lab • Deep Technical Report'}
          </span>
        </div>

        <!-- Hero Headline -->
        <h1 class="fluid-hero-title font-display font-extrabold tracking-tight text-white mb-2 sm:mb-3">
          MiniMax-M3
        </h1>
        
        <div class="fluid-hero-subtitle font-display font-bold tracking-tight text-gradient-emerald mb-6">
          ${isArabic ? 'تحت وطأة اختبارات الضغط الواقعية' : 'Stress Tested.'}
        </div>

        <!-- Subtitle -->
        <p class="fluid-body-lead max-w-3xl text-slate-300 font-normal leading-relaxed mb-8 sm:mb-10 text-balance px-2">
          ${isArabic 
            ? 'تقييم يدوي عملي لـ <span class="text-white font-semibold">25 اختباراً واقعياً</span> عبر الاستدلال، والبرمجة، والالتزام بالقيود، واللغة العربية، والسياق الطويل، وموثوقية الإنتاج.'
            : 'A <span class="text-white font-semibold">25-test manual evaluation</span> of reasoning, coding, instruction following, Arabic, long context, and reliability.'}
        </p>

        <!-- High-Impact Benchmark Metadata Grid -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 w-full max-w-3xl mb-8 sm:mb-10">
          
          <div class="glass-panel p-3 sm:p-4 text-center border-white/[0.08] hover:border-emerald-500/30 transition-all">
            <div class="text-[10px] sm:text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">${isArabic ? 'نوع التقييم' : 'Evaluation Type'}</div>
            <div class="font-display font-bold text-xs sm:text-sm md:text-base text-white">${isArabic ? 'تقييم يدوي' : 'Manual UI'}</div>
          </div>

          <div class="glass-panel p-3 sm:p-4 text-center border-white/[0.08] hover:border-emerald-500/30 transition-all">
            <div class="text-[10px] sm:text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">${isArabic ? 'النطاق' : 'Scope'}</div>
            <div class="font-display font-bold text-xs sm:text-sm md:text-base text-white">${isArabic ? '25 اختباراً' : '25 Test Cases'}</div>
          </div>

          <div class="glass-panel p-3 sm:p-4 text-center border-emerald-500/30 bg-emerald-950/20 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
            <div class="text-[10px] sm:text-[11px] font-mono text-emerald-400 uppercase tracking-wider mb-1 font-semibold">${isArabic ? 'النتيجة الإجمالية' : 'Overall Score'}</div>
            <div class="font-display font-black text-lg sm:text-xl md:text-2xl text-emerald-300 font-mono">74.8 <span class="text-[10px] sm:text-xs font-normal text-emerald-400/70">/ 100</span></div>
          </div>

          <div class="glass-panel p-3 sm:p-4 text-center border-white/[0.08] hover:border-emerald-500/30 transition-all">
            <div class="text-[10px] sm:text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-1">${isArabic ? 'النتيجة الخام' : 'Raw Points'}</div>
            <div class="font-display font-bold text-xs sm:text-sm md:text-base text-amber-300 font-mono">449.5 / 601</div>
          </div>

        </div>

        <!-- Action CTAs (Responsive Stack on Mobile) -->
        <div class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0">
          <button id="hero-btn-presentation" class="touch-target flex items-center justify-center space-x-2 rtl:space-x-reverse px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-black font-bold text-sm transition-all shadow-[0_0_30px_rgba(16,185,129,0.35)] hover:scale-[1.02] active:scale-95">
            <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <span>${isArabic ? 'بدء العرض التقديمي الكامل' : 'Launch Presentation Deck'}</span>
          </button>

          <button id="hero-btn-explorer" class="touch-target flex items-center justify-center space-x-2 rtl:space-x-reverse px-5 py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/[0.12] font-medium text-sm transition-all hover:scale-[1.02] active:scale-95">
            <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path>
            </svg>
            <span>${isArabic ? 'استعراض جميع الاختبارات (25)' : 'Explore All 25 Tests'}</span>
          </button>

          <a href="#section-architecture" class="touch-target flex items-center justify-center space-x-2 rtl:space-x-reverse px-5 py-3.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] text-slate-300 hover:text-white border border-white/[0.08] font-medium text-sm transition-all">
            <span>${isArabic ? 'معمارية الحل' : 'View Architecture'}</span>
            <svg class="w-4 h-4 text-slate-400 rtl:rotate-180 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
            </svg>
          </a>
        </div>

        <!-- Scroll Down Cue -->
        <div class="mt-10 sm:mt-14 flex flex-col items-center text-slate-500 hover:text-slate-300 transition-colors cursor-pointer" id="hero-scroll-cue">
          <span class="text-[10px] sm:text-[11px] font-mono tracking-widest uppercase mb-1">${isArabic ? 'انتقل للاستكشاف' : 'Scroll to Investigate'}</span>
          <svg class="w-4 h-4 animate-bounce text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>

      </div>
    </section>
  `;

  // Attach button events
  document.getElementById('hero-btn-presentation')?.addEventListener('click', () => {
    sound.playSuccess();
    if (onOpenPresentation) onOpenPresentation();
  });

  document.getElementById('hero-btn-explorer')?.addEventListener('click', () => {
    sound.playModalOpen();
    if (onOpenTestExplorer) onOpenTestExplorer();
  });

  document.getElementById('hero-scroll-cue')?.addEventListener('click', () => {
    sound.playClick();
    document.getElementById('section-executive-summary')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Initialize Interactive Neural Canvas
  initNeuralCanvas();
}

function initNeuralCanvas() {
  const canvas = document.getElementById('hero-neural-canvas');
  if (!canvas || typeof canvas.getContext !== 'function') return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = (canvas.width = canvas.offsetWidth);
  let height = (canvas.height = canvas.offsetHeight);

  const onResize = () => {
    if (!canvas) return;
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  };
  window.addEventListener('resize', onResize);

  // Responsive particle density
  const isMobile = window.innerWidth < 768;
  const numNodes = isMobile 
    ? Math.min(Math.floor((width * height) / 20000), 30)
    : Math.min(Math.floor((width * height) / 12000), 75);
    
  const nodes = [];

  for (let i = 0; i < numNodes; i++) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (isMobile ? 0.25 : 0.4),
      vy: (Math.random() - 0.5) * (isMobile ? 0.25 : 0.4),
      radius: Math.random() * 1.8 + 1.0,
      isStressPoint: Math.random() > 0.85,
      pulse: Math.random() * Math.PI * 2
    });
  }

  let mouseX = -1000;
  let mouseY = -1000;

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  });

  canvas.addEventListener('mouseleave', () => {
    mouseX = -1000;
    mouseY = -1000;
  });

  function render() {
    ctx.clearRect(0, 0, width, height);

    const maxDist = isMobile ? 80 : 120;

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      node.x += node.vx;
      node.y += node.vy;
      node.pulse += 0.03;

      if (node.x < 0) node.x = width;
      if (node.x > width) node.x = 0;
      if (node.y < 0) node.y = height;
      if (node.y > height) node.y = 0;

      const dx = mouseX - node.x;
      const dy = mouseY - node.y;
      const distToMouse = Math.sqrt(dx * dx + dy * dy);
      if (distToMouse < 140) {
        node.x -= (dx / distToMouse) * 0.8;
        node.y -= (dy / distToMouse) * 0.8;
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const other = nodes[j];
        const dX = other.x - node.x;
        const dY = other.y - node.y;
        const dist = Math.sqrt(dX * dX + dY * dY);

        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.25;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(other.x, other.y);
          
          if (node.isStressPoint && other.isStressPoint) {
            ctx.strokeStyle = `rgba(244, 63, 94, ${alpha * 1.5})`;
            ctx.setLineDash([3, 3]);
          } else if (node.isStressPoint || other.isStressPoint) {
            ctx.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
            ctx.setLineDash([]);
          } else {
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.6})`;
            ctx.setLineDash([]);
          }
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      ctx.beginPath();
      const currentRadius = node.radius + Math.sin(node.pulse) * 0.5;
      ctx.arc(node.x, node.y, currentRadius, 0, Math.PI * 2);

      if (node.isStressPoint) {
        ctx.fillStyle = '#f43f5e';
        ctx.shadowColor = 'rgba(244, 63, 94, 0.6)';
        ctx.shadowBlur = 6;
      } else {
        ctx.fillStyle = '#10b981';
        ctx.shadowColor = 'rgba(16, 185, 129, 0.4)';
        ctx.shadowBlur = 3;
      }
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    if (typeof requestAnimationFrame !== 'undefined') {
      requestAnimationFrame(render);
    }
  }

  render();
}
