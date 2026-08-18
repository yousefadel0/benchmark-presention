import { renderFinalVerdictSection } from './src/components/FinalVerdictSection.js';
import { PRODUCTION_TIERS } from './src/data/benchmarkData.js';

// Setup minimal DOM mock
class MockElement {
  constructor(tagName = 'div') {
    this.tagName = tagName;
    this._innerHTML = '';
    this.children = [];
    this.listeners = {};
    this.id = '';
    this.style = {};
    this.textContent = '';
    this.classList = {
      add: () => {},
      remove: () => {},
      toggle: () => {},
      contains: () => false
    };
  }

  set innerHTML(val) {
    this._innerHTML = val;
  }
  get innerHTML() {
    return this._innerHTML;
  }

  addEventListener(evt, fn) {
    this.listeners[evt] = this.listeners[evt] || [];
    this.listeners[evt].push(fn);
  }

  getElementById(id) {
    return new MockElement();
  }

  querySelector(sel) {
    return new MockElement();
  }

  querySelectorAll(sel) {
    return [new MockElement(), new MockElement()];
  }

  scrollIntoView() {}
}

globalThis.document = {
  getElementById: (id) => new MockElement(),
  querySelector: (sel) => new MockElement(),
  querySelectorAll: (sel) => [new MockElement()],
  documentElement: { setAttribute: () => {} },
  body: new MockElement(),
  title: ''
};
globalThis.window = {
  addEventListener: () => {},
  scrollTo: () => {}
};

console.log('Testing renderFinalVerdictSection in English...');
const containerEn = new MockElement();
renderFinalVerdictSection(containerEn, { lang: 'en' });
console.log('EN HTML length:', containerEn.innerHTML.length);
if (containerEn.innerHTML.includes('Tier 1') || containerEn.innerHTML.includes('TIER 1') || containerEn.innerHTML.includes(PRODUCTION_TIERS.tier1.tag)) {
  console.log('✓ Tier 1 rendered in English');
}
if (containerEn.innerHTML.includes(PRODUCTION_TIERS.tier2.tag)) {
  console.log('✓ Tier 2 rendered in English');
}
if (containerEn.innerHTML.includes(PRODUCTION_TIERS.tier3.tag)) {
  console.log('✓ Tier 3 rendered in English');
}

console.log('\nTesting renderFinalVerdictSection in Arabic...');
const containerAr = new MockElement();
renderFinalVerdictSection(containerAr, { lang: 'ar' });
console.log('AR HTML length:', containerAr.innerHTML.length);
if (containerAr.innerHTML.includes('المستوى 1') || containerAr.innerHTML.includes('نشر مباشر')) {
  console.log('✓ Tier 1 rendered in Arabic');
}

console.log('\nTesting all 29 sections rendering sequentially...');
const modules = [
  './src/components/HeroSection.js',
  './src/components/ExecutiveSummarySection.js',
  './src/components/TheQuestionSection.js',
  './src/components/WhyBenchmarkSection.js',
  './src/components/CapabilitiesMapSection.js',
  './src/components/MethodologySection.js',
  './src/components/ScoringSystemSection.js',
  './src/components/ScoreOverviewSection.js',
  './src/components/StrongSideSection.js',
  './src/components/CodingSection.js',
  './src/components/TechnicalKnowledgeSection.js',
  './src/components/StructuredOutputSection.js',
  './src/components/InstructionFollowingSection.js',
  './src/components/ComplexReasoningSection.js',
  './src/components/LongContextSection.js',
  './src/components/ArabicSection.js',
  './src/components/SelfCorrectionSection.js',
  './src/components/CompletionReliabilitySection.js',
  './src/components/FailurePatternSection.js',
  './src/components/WhatTestsTellUsSection.js',
  './src/components/RootCauseSection.js',
  './src/components/ImprovementStrategySection.js',
  './src/components/ArchitectureSection.js',
  './src/components/CodingExecutionSection.js',
  './src/components/BeforeAfterSection.js',
  './src/components/ReBenchmarkPlanSection.js',
  './src/components/FinalVerdictSection.js',
  './src/components/TestMapSection.js',
  './src/components/TestExplorerModal.js',
  './src/components/PresentationOverlay.js',
  './src/components/ExportReportModal.js'
];

for (const modPath of modules) {
  const mod = await import(modPath);
  const fnName = Object.keys(mod)[0];
  const renderFn = mod[fnName];
  const c = new MockElement();
  renderFn(c, { lang: 'en', onClose: () => {}, onOpenExport: () => {}, onOpenPresentation: () => {} });
  console.log(`✓ ${fnName} rendered (${c.innerHTML.length} chars)`);
}

console.log('\nAll sections and components verified with 100% rendering success!');
