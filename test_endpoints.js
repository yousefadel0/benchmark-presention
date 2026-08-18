import http from 'http';

const urls = [
  '/',
  '/src/app.js',
  '/src/styles/main.css',
  '/src/data/benchmarkData.js',
  '/src/audio/soundFX.js',
  '/src/components/Navigation.js',
  '/src/components/HeroSection.js',
  '/src/components/ExecutiveSummarySection.js',
  '/src/components/TheQuestionSection.js',
  '/src/components/WhyBenchmarkSection.js',
  '/src/components/CapabilitiesMapSection.js',
  '/src/components/MethodologySection.js',
  '/src/components/ScoringSystemSection.js',
  '/src/components/ScoreOverviewSection.js',
  '/src/components/StrongSideSection.js',
  '/src/components/CodingSection.js',
  '/src/components/TechnicalKnowledgeSection.js',
  '/src/components/StructuredOutputSection.js',
  '/src/components/InstructionFollowingSection.js',
  '/src/components/ComplexReasoningSection.js',
  '/src/components/LongContextSection.js',
  '/src/components/ArabicSection.js',
  '/src/components/SelfCorrectionSection.js',
  '/src/components/CompletionReliabilitySection.js',
  '/src/components/FailurePatternSection.js',
  '/src/components/WhatTestsTellUsSection.js',
  '/src/components/RootCauseSection.js',
  '/src/components/ImprovementStrategySection.js',
  '/src/components/ArchitectureSection.js',
  '/src/components/CodingExecutionSection.js',
  '/src/components/BeforeAfterSection.js',
  '/src/components/ReBenchmarkPlanSection.js',
  '/src/components/FinalVerdictSection.js',
  '/src/components/TestMapSection.js',
  '/src/components/TestExplorerModal.js',
  '/src/components/PresentationOverlay.js',
  '/src/components/ExportReportModal.js'
];

async function checkAll() {
  let passed = 0;
  for (const path of urls) {
    await new Promise((resolve) => {
      http.get(`http://127.0.0.1:3000${path}`, (res) => {
        if (res.statusCode === 200) {
          passed++;
          console.log(`[PASS 200] ${path}`);
        } else {
          console.error(`[FAIL ${res.statusCode}] ${path}`);
        }
        resolve();
      }).on('error', (err) => {
        console.error(`[ERROR] ${path}: ${err.message}`);
        resolve();
      });
    });
  }
  console.log(`\nVerified ${passed}/${urls.length} files successfully served.`);
}

checkAll();
