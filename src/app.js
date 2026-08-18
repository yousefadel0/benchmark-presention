import { renderNavigation } from './components/Navigation.js';
import { renderHeroSection } from './components/HeroSection.js';
import { renderExecutiveSummarySection } from './components/ExecutiveSummarySection.js';
import { renderTheQuestionSection } from './components/TheQuestionSection.js';
import { renderWhyBenchmarkSection } from './components/WhyBenchmarkSection.js';
import { renderCapabilitiesMapSection } from './components/CapabilitiesMapSection.js';
import { renderMethodologySection } from './components/MethodologySection.js';
import { renderScoringSystemSection } from './components/ScoringSystemSection.js';
import { renderScoreOverviewSection } from './components/ScoreOverviewSection.js';
import { renderStrongSideSection } from './components/StrongSideSection.js';
import { renderCodingSection } from './components/CodingSection.js';
import { renderTechnicalKnowledgeSection } from './components/TechnicalKnowledgeSection.js';
import { renderStructuredOutputSection } from './components/StructuredOutputSection.js';
import { renderInstructionFollowingSection } from './components/InstructionFollowingSection.js';
import { renderComplexReasoningSection } from './components/ComplexReasoningSection.js';
import { renderLongContextSection } from './components/LongContextSection.js';
import { renderArabicSection } from './components/ArabicSection.js';
import { renderSelfCorrectionSection } from './components/SelfCorrectionSection.js';
import { renderCompletionReliabilitySection } from './components/CompletionReliabilitySection.js';
import { renderFailurePatternSection } from './components/FailurePatternSection.js';
import { renderWhatTestsTellUsSection } from './components/WhatTestsTellUsSection.js';
import { renderRootCauseSection } from './components/RootCauseSection.js';
import { renderImprovementStrategySection } from './components/ImprovementStrategySection.js';
import { renderArchitectureSection } from './components/ArchitectureSection.js';
import { renderCodingExecutionSection } from './components/CodingExecutionSection.js';
import { renderBeforeAfterSection } from './components/BeforeAfterSection.js';
import { renderReBenchmarkPlanSection } from './components/ReBenchmarkPlanSection.js';
import { renderFinalVerdictSection } from './components/FinalVerdictSection.js';
import { renderTestMapSection } from './components/TestMapSection.js';
import { renderTestExplorerModal } from './components/TestExplorerModal.js';
import { renderPresentationOverlay } from './components/PresentationOverlay.js';
import { renderExportReportModal } from './components/ExportReportModal.js';
import { sound } from './audio/soundFX.js';

class BenchmarkApp {
  constructor() {
    this.lang = localStorage.getItem('minimax_lang') || 'en';
    this.viewMode = localStorage.getItem('minimax_view_mode') || 'technical'; // 'executive' or 'technical'
    this.navContainer = document.getElementById('app-nav');
    this.mainContainer = document.getElementById('app-main');
    this.modalContainer = document.getElementById('app-modal');
    this.presentationContainer = document.getElementById('app-presentation');
    this.activePresentationOverlay = null;
    this.testExplorerController = null;
  }

  init() {
    // 1. Sync Document Direction & Classes
    this.applyDirectionAndTheme();

    // 2. Render Navigation
    this.renderNav();

    // 3. Render All 29 Structured Sections
    this.renderAllSections();

    // 4. Setup Global Keyboard Shortcuts
    this.setupGlobalShortcuts();
  }

  applyDirectionAndTheme() {
    document.documentElement.setAttribute('lang', this.lang);
    document.documentElement.setAttribute('dir', this.lang === 'ar' ? 'rtl' : 'ltr');
    document.body.classList.toggle('mode-executive', this.viewMode === 'executive');
    document.body.classList.toggle('mode-technical', this.viewMode === 'technical');
  }

  toggleLanguage() {
    this.lang = this.lang === 'en' ? 'ar' : 'en';
    localStorage.setItem('minimax_lang', this.lang);
    this.applyDirectionAndTheme();
    this.renderNav();
    this.renderAllSections();
  }

  toggleViewMode() {
    this.viewMode = this.viewMode === 'technical' ? 'executive' : 'technical';
    localStorage.setItem('minimax_view_mode', this.viewMode);
    this.applyDirectionAndTheme();
    this.renderNav();
  }

  renderNav() {
    renderNavigation(this.navContainer, {
      lang: this.lang,
      viewMode: this.viewMode,
      onToggleLang: () => this.toggleLanguage(),
      onToggleViewMode: () => this.toggleViewMode(),
      onOpenPresentation: () => this.openPresentationMode(),
      onOpenTestExplorer: () => this.openTestExplorer(),
      onOpenExport: () => this.openExportModal()
    });
  }

  renderAllSections() {
    const lang = this.lang;
    this.mainContainer.innerHTML = `
      <div id="section-01-container"></div>
      <div id="section-02-container"></div>
      <div id="section-03-container"></div>
      <div id="section-04-container"></div>
      <div id="section-05-container"></div>
      <div id="section-06-container"></div>
      <div id="section-07-container"></div>
      <div id="section-08-container"></div>
      <div id="section-09-container"></div>
      <div id="section-10-container"></div>
      <div id="section-11-container"></div>
      <div id="section-12-container"></div>
      <div id="section-13-container"></div>
      <div id="section-14-container"></div>
      <div id="section-15-container"></div>
      <div id="section-16-container"></div>
      <div id="section-17-container"></div>
      <div id="section-18-container"></div>
      <div id="section-19-container"></div>
      <div id="section-20-container"></div>
      <div id="section-21-container"></div>
      <div id="section-22-container"></div>
      <div id="section-23-container"></div>
      <div id="section-24-container"></div>
      <div id="section-25-container"></div>
      <div id="section-26-container"></div>
      <div id="section-27-container"></div>
      <div id="section-28-container"></div>
      <div id="section-29-container"></div>
    `;

    renderHeroSection(document.getElementById('section-01-container'), {
      lang,
      onOpenPresentation: () => this.openPresentationMode(),
      onOpenTestExplorer: () => this.openTestExplorer()
    });

    renderExecutiveSummarySection(document.getElementById('section-02-container'), {
      lang,
      onOpenPresentation: () => this.openPresentationMode(),
      onOpenTestExplorer: () => this.openTestExplorer()
    });

    renderTheQuestionSection(document.getElementById('section-03-container'), { lang });

    renderWhyBenchmarkSection(document.getElementById('section-04-container'), { lang });

    renderCapabilitiesMapSection(document.getElementById('section-05-container'), {
      lang,
      onSelectCapability: (cap) => {
        this.openTestExplorer(cap.testsLinked[0]?.replace('#',''));
      },
      onOpenTestById: (id) => this.openTestExplorer(id)
    });

    renderMethodologySection(document.getElementById('section-06-container'), { lang });

    renderScoringSystemSection(document.getElementById('section-07-container'), { lang });

    renderScoreOverviewSection(document.getElementById('section-08-container'), { lang });

    renderStrongSideSection(document.getElementById('section-09-container'), {
      lang,
      onOpenTestById: (id) => this.openTestExplorer(id)
    });

    renderCodingSection(document.getElementById('section-11-container'), { lang });

    renderTechnicalKnowledgeSection(document.getElementById('section-12-container'), {
      lang,
      onOpenTestById: (id) => this.openTestExplorer(id)
    });

    renderStructuredOutputSection(document.getElementById('section-13-container'), { lang });

    renderInstructionFollowingSection(document.getElementById('section-14-container'), {
      lang,
      onOpenTestById: (id) => this.openTestExplorer(id)
    });

    renderComplexReasoningSection(document.getElementById('section-15-container'), { lang });

    renderLongContextSection(document.getElementById('section-16-container'), { lang });

    renderArabicSection(document.getElementById('section-17-container'), {
      lang,
      onOpenTestById: (id) => this.openTestExplorer(id)
    });

    renderSelfCorrectionSection(document.getElementById('section-18-container'), { lang });

    renderCompletionReliabilitySection(document.getElementById('section-19-container'), { lang });

    renderFailurePatternSection(document.getElementById('section-20-container'), { lang });

    renderWhatTestsTellUsSection(document.getElementById('section-21-container'), { lang });

    renderRootCauseSection(document.getElementById('section-22-container'), {
      lang,
      onOpenTestById: (id) => this.openTestExplorer(id)
    });

    renderImprovementStrategySection(document.getElementById('section-23-container'), { lang });

    renderArchitectureSection(document.getElementById('section-24-container'), { lang });

    renderCodingExecutionSection(document.getElementById('section-25-container'), { lang });

    renderBeforeAfterSection(document.getElementById('section-26-container'), { lang });

    renderReBenchmarkPlanSection(document.getElementById('section-27-container'), { lang });

    renderFinalVerdictSection(document.getElementById('section-28-container'), {
      lang,
      onOpenExport: () => this.openExportModal(),
      onOpenPresentation: () => this.openPresentationMode()
    });

    renderTestMapSection(document.getElementById('section-29-container'), {
      lang,
      onOpenTestById: (id) => this.openTestExplorer(id)
    });
  }

  openTestExplorer(initialTestId = null) {
    this.testExplorerController = renderTestExplorerModal(this.modalContainer, {
      lang: this.lang,
      onClose: () => {
        this.modalContainer.innerHTML = '';
      }
    });

    if (initialTestId && this.testExplorerController) {
      this.testExplorerController.selectTest(initialTestId);
    }
  }

  openExportModal() {
    renderExportReportModal(this.modalContainer, {
      lang: this.lang,
      onClose: () => {
        this.modalContainer.innerHTML = '';
      }
    });
  }

  openPresentationMode() {
    if (this.activePresentationOverlay) {
      this.activePresentationOverlay.destroy();
    }

    this.activePresentationOverlay = renderPresentationOverlay(this.presentationContainer, {
      lang: this.lang,
      onClose: () => {
        if (this.activePresentationOverlay) {
          this.activePresentationOverlay.destroy();
          this.activePresentationOverlay = null;
        }
        this.presentationContainer.innerHTML = '';
      }
    });
  }

  setupGlobalShortcuts() {
    window.addEventListener('keydown', (e) => {
      // Toggle presentation mode on 'p' or 'P'
      if ((e.key === 'p' || e.key === 'P') && !this.activePresentationOverlay && !this.modalContainer.hasChildNodes() && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        sound.playSuccess();
        this.openPresentationMode();
      }

      // Close modals on Esc
      if (e.key === 'Escape') {
        if (this.modalContainer.hasChildNodes()) {
          this.modalContainer.innerHTML = '';
          sound.playClick();
        }
      }
    });
  }
}

// Bootstrap on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  const app = new BenchmarkApp();
  app.init();
});
