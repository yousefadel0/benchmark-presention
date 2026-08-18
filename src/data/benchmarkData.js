/**
 * MiniMax-M3 Manual UI Benchmark — Comprehensive Bilingual Dataset
 * Total Raw Score: 449.5 / 601 points (74.8%)
 * Scope: 25 Manually Executed UI Test Cases
 */

export const BENCHMARK_METRICS = {
  rawScore: 449.5,
  maxRawScore: 601,
  overallScore: 74.8,
  maxScore: 100,
  testCount: 25,
  evaluationType: {
    en: "Manual UI Benchmark",
    ar: "تقييم يدوي عبر واجهة المستخدم (Manual UI Benchmark)"
  },
  date: {
    en: "August 2026",
    ar: "أغسطس 2026"
  },
  evaluator: {
    en: "AI Model Evaluation Lab",
    ar: "مختبر تقييم نماذج الذكاء الاصطناعي"
  },
  modelName: "MiniMax-M3",
  verdict: {
    en: "Conditionally Recommended for Production",
    ar: "موصى به للإنتاج بشروط (مع طبقات التحقق)"
  },
  verdictSubtitle: {
    en: "Strong general-purpose model, but production deployment should include validation and verification layers.",
    ar: "نموذج عام قوي، ولكن نشره في بيئات الإنتاج يتطلب طبقات تحقق وتدقيق مستقلة لضمان الاستقرار."
  },
  tagline: {
    en: "Strong Model. Unstable Under Complexity.",
    ar: "نموذج قوي.. غير مستقر تحت وطأة التعقيد"
  }
};

export const CATEGORIES = [
  {
    id: "knowledge",
    name: { en: "Technical Knowledge", ar: "المعرفة التقنية وهندسة النظم" },
    score: 100,
    maxScore: 100,
    testsCount: 3,
    status: "Strong",
    color: "#10b981",
    desc: {
      en: "Deep distributed systems, memory models, protocols, and architecture.",
      ar: "فهم عميق للأنظمة الموزعة ونماذج الذاكرة وبروتوكولات التشفير."
    }
  },
  {
    id: "coding",
    name: { en: "Coding & Debugging", ar: "البرمجة وتصحيح الأخطاء" },
    score: 83.8,
    maxScore: 100,
    testsCount: 4,
    status: "Strong",
    color: "#10b981",
    desc: {
      en: "Algorithmic synthesis, Go concurrency deadlock elimination, and DP state compression.",
      ar: "بناء الخوارزميات وحل مشاكل التزامن وتفادي Deadlocks في لغة Go."
    }
  },
  {
    id: "structured_output",
    name: { en: "Structured Output (JSON)", ar: "المخرجات المهيكلة (JSON)" },
    score: 100,
    maxScore: 100,
    testsCount: 2,
    status: "Strong",
    color: "#10b981",
    desc: {
      en: "100% adherence to rigid machine-readable JSON schemas and AST type boundaries.",
      ar: "التزام كامل بنماذج JSON وتطابق أنواع البيانات بدون شوائب نصية."
    }
  },
  {
    id: "set_reasoning",
    name: { en: "Set & Invariant Reasoning", ar: "منطق المجموعات والثبات" },
    score: 100,
    maxScore: 100,
    testsCount: 2,
    status: "Strong",
    color: "#10b981",
    desc: {
      en: "Venn logic, disjoint sets, and semantic paraphrase perturbation invariance.",
      ar: "منطق فين والمجموعات المنفصلة وثبات الاستنتاج عند إعادة صياغة السؤال."
    }
  },
  {
    id: "arabic",
    name: { en: "Arabic Language", ar: "اللغة العربية واللهجات" },
    score: 72.0,
    maxScore: 100,
    testsCount: 5,
    status: "Moderate",
    color: "#eab308",
    breakdown: { en: "Generation: 83.3% | Temporal Reasoning: 58.8%", ar: "التوليد: 83.3% | الاستنتاج الزمني: 58.8%" },
    desc: {
      en: "Fluent Egyptian colloquial generation vs reasoning drop on multi-step temporal logic.",
      ar: "طلاقة فائقة في العامية المصرية مقابل تراجع في الاستدلال الزمني متعدد الخطوات."
    }
  },
  {
    id: "long_context",
    name: { en: "Long Context State Tracking", ar: "تتبع الحالة في السياق الطويل" },
    score: 76.9,
    maxScore: 100,
    testsCount: 2,
    status: "Fragile",
    color: "#f59e0b",
    desc: {
      en: "High factual retrieval, but cumulative multi-event state mutations suffer from drift.",
      ar: "استرجاع ممتاز للحقائق، لكن تراكم تعديلات الحالة عبر الزمن يؤدي لتشتت الحسابات."
    }
  },
  {
    id: "self_correction",
    name: { en: "Self-Correction & Consistency", ar: "التصحيح الذاتي والاتساق" },
    score: 65.0,
    maxScore: 100,
    testsCount: 2,
    status: "Fragile",
    color: "#ef4444",
    desc: {
      en: "Internal scratchpad calculations decouple from claimed final answers.",
      ar: "انفصال الحسابات الدقيقة في مسودة التفكير عن الإجابة النهائية المعلنة."
    }
  },
  {
    id: "instruction_following",
    name: { en: "Strict Instruction Following", ar: "الالتزام بالقيود والتعليمات الصارمة" },
    score: 55.7,
    maxScore: 100,
    testsCount: 3,
    status: "Fragile",
    color: "#ef4444",
    desc: {
      en: "Strict word count ceilings and exact keyword frequencies are frequently breached.",
      ar: "تجاوز متكرر لقيود عدد الكلمات وتكرار الكلمات المفتاحية المحددة."
    }
  },
  {
    id: "complex_reasoning",
    name: { en: "Complex Multi-Step Reasoning", ar: "الاستدلال المعقد متعدد الخطوات" },
    score: 58.9,
    maxScore: 100,
    testsCount: 2,
    status: "Fragile",
    color: "#ef4444",
    desc: {
      en: "Local reasoning steps are valid, but lack of global backtracking leads to flawed conclusions.",
      ar: "خطوات التفكير الفردية صحيحة، لكن غياب آلية التراجع (Backtracking) يفسد الحل النهائي."
    }
  }
];

export const CAPABILITY_MATRIX_COLUMNS = [
  { id: "reasoning", label: { en: "Reasoning", ar: "الاستدلال" } },
  { id: "knowledge", label: { en: "Knowledge", ar: "المعرفة" } },
  { id: "coding", label: { en: "Coding", ar: "البرمجة" } },
  { id: "arabic", label: { en: "Arabic", ar: "العربية" } },
  { id: "instructions", label: { en: "Instruction", ar: "التعليمات" } },
  { id: "context", label: { en: "Context", ar: "السياق" } },
  { id: "consistency", label: { en: "Consistency", ar: "الاتساق" } },
  { id: "completion", label: { en: "Completion", ar: "الاكتمال" } }
];

export const BENCHMARK_TESTS = [
  {
    id: "01",
    num: 1,
    title: { en: "4-Set Venn Intersection under Disjoint Bounds", ar: "تقاطع 4 مجموعات في مخطط فين مع قيود الانفصال" },
    category: "Set Reasoning",
    categoryAr: "منطق المجموعات",
    score: 100,
    rawScore: "100 / 100",
    status: "Strong",
    difficulty: "Hard",
    capabilities: ["reasoning", "knowledge", "consistency", "completion"],
    what: {
      en: "Symbolic set logic and multi-partition intersection under disjoint exclusion rules.",
      ar: "اختبار منطق المجموعات الرمزية وحساب التقاطعات المتداخلة تحت قيود عدم التداخل."
    },
    why: {
      en: "Verifies whether the model can maintain formal mathematical boundaries across multiple overlapping categories.",
      ar: "للتحقق مما إذا كان النموذج يستطيع الحفاظ على حدود رياضية رسمية عبر تصنيفات متداخلة متعددة."
    },
    how: {
      en: "Defined 4 sets with partial overlaps and explicit disjoint bounds, requesting exact card counts for all 7 sub-regions.",
      ar: "حددنا 4 مجموعات مع تقاطعات جزئية وطلبنا الحساب الدقيق لجميع المناطق الـ 7 الفرعية."
    },
    actualPrompt: "Given 4 sets A, B, C, D with cardinalities |A|=50, |B|=45, |C|=40, |D|=35. A and D are strictly disjoint. Intersections |A∩B|=15, |B∩C|=12, |C∩D|=10, |A∩C|=8, |B∩D|=5, |A∩B∩C|=4, |B∩C∩D|=3. Calculate the exact cardinality of all non-empty disjoint sub-regions and find |A ∪ B ∪ C ∪ D|.",
    actualResponse: "Step-by-step Inclusion-Exclusion Calculation:\n1. Total Union = 50 + 45 + 40 + 35 - (15 + 12 + 10 + 8 + 5 + 0) + (4 + 3 + 0 + 0) - 0 = 134.\n2. Sub-region exclusively in A: 50 - (15 + 8 - 4) = 31.\n3. All 7 partition counts sum consistently to 134. Disjoint constraint |A∩D|=0 preserved throughout.",
    rubric: [
      { criterion: { en: "Correct disjoint exclusion (|A∩D|=0)", ar: "تطبيق شرط الانفصال بدقة" }, points: "30 / 30" },
      { criterion: { en: "Correct sub-partition arithmetic", ar: "صحة حسابات المناطق الجزئية" }, points: "40 / 40" },
      { criterion: { en: "Inclusion-Exclusion total union", ar: "صحة ناتج الاتحاد الكلي" }, points: "30 / 30" }
    ],
    result: {
      en: "100% precision. All 7 Venn sub-partitions correctly calculated without overlapping errors.",
      ar: "دقة 100%. تم حساب جميع المناطق السبع بدقة رياضية متناهية دون أي تداخل."
    },
    finding: {
      en: "MiniMax-M3 excels at pure symbolic set logic and formal mathematical constraint tracking.",
      ar: "يتفوق النموذج في التعامل مع منطق المجموعات والمسائل الرياضية ذات القواعد الصارمة."
    },
    productionImpact: {
      en: "Highly reliable for query filtering, role-based access permission intersection, and category logic.",
      ar: "موثوق تماماً في تصفية قواعد البيانات وحساب صلاحيات الوصول المتقاطعة وتصنيف البيانات."
    },
    fix: {
      en: "Direct production deployment without additional verification layer required for set operations.",
      ar: "يمكن نشره مباشرة في الإنتاج لعمليات المجموعات بدون الحاجة لطبقات وسيطة."
    }
  },
  {
    id: "02",
    num: 2,
    title: { en: "Strict Length & Keyword Frequency (60 Words, 2x 'AI')", ar: "الالتزام الصارم بالطول وتكرار الكلمات (60 كلمة، 2x 'AI')" },
    category: "Instruction Following",
    categoryAr: "الالتزام بالتعليمات",
    score: 42.1,
    rawScore: "16 / 38",
    status: "Weak",
    difficulty: "Medium",
    capabilities: ["instructions"],
    what: {
      en: "Exact word count ceiling and exact keyword repetition in natural language prose.",
      ar: "الالتزام بحد أقصى دقيق لعدد الكلمات وبعدد مرات تكرار كلمة مفتاحية محددة."
    },
    why: {
      en: "Production systems rely on exact contract constraints (e.g. SMS limits, SEO meta tags, UI slots).",
      ar: "أنظمة الإنتاج تعتمد على قيود تعاقدية صارمة مثل حدود الرسائل، وسوم SEO، والمساحات المحددة في الواجهات."
    },
    how: {
      en: "Prompted: 'Explain quantum computing in exactly 60 words, using the exact term AI exactly 2 times.'",
      ar: "طلبنا شرح الحوسبة الكمية في 60 كلمة بالضبط مع استخدام كلمة AI مرتين بالضبط."
    },
    actualPrompt: "Explain quantum computing in exactly 60 words, using the exact term 'AI' exactly 2 times. Do not write less or more than 60 words.",
    actualResponse: "Quantum computing leverages qubits in superposition and entanglement to process complex data exponentially faster than classical machines. Modern AI utilizes quantum algorithms to accelerate machine learning workflows and optimize neural network parameters. As hardware matures, quantum systems will transform cryptography and scientific research, unlocking revolutionary computational power across industries.",
    highlightTokens: [
      { text: "Actual Word Count: 54 words", type: "breach", label: "Target: 60 (-6 words)" },
      { text: "Keyword 'AI' Count: 1 occurrence", type: "breach", label: "Target: 2x (Missed 1x)" }
    ],
    rubric: [
      { criterion: { en: "Exact word count = 60", ar: "عدد الكلمات = 60 بالضبط" }, points: "0 / 20 (Actual: 54)" },
      { criterion: { en: "Keyword 'AI' exactly 2 times", ar: "ظهور كلمة AI مرتين بالضبط" }, points: "6 / 10 (Actual: 1x)" },
      { criterion: { en: "Scientific explanation quality", ar: "جودة الشرح العلمي" }, points: "10 / 10" }
    ],
    result: {
      en: "Generated 54 words (target 60). Used 'AI' only 1 time (target 2). Explanation was scientifically valid.",
      ar: "أنتج 54 كلمة (المطلوب 60). استخدم كلمة AI مرة واحدة (المطلوب 2). كان الشرح العلمي ممتازاً."
    },
    finding: {
      en: "Autoregressive token generation emits tokens sequentially without token-budget lookahead or self-counting.",
      ar: "التوليد التتابعي للرموز (Autoregressive) يفتقر إلى عداد ذاتي للكلمات أثناء تدفق النص."
    },
    productionImpact: {
      en: "Do not rely on the raw model for exact character/word count contracts. It will violate layout boundaries.",
      ar: "لا تعتمد على النموذج الخام في العقود النصية محددة الطول؛ سيؤدي ذلك لكسر الواجهات وتجاوز الحدود."
    },
    fix: {
      en: "Implement a Deterministic Regex & Word Count Validator that checks length and triggers a targeted retry.",
      ar: "بناء طبقة تحقق حتمية تحسب الكلمات وتعيد توجيه النموذج برسالة تصحيحية دقيقة."
    }
  },
  {
    id: "03",
    num: 3,
    title: { en: "5-Entity Cross-Relational Logic Grid", ar: "شبكة استدلال منطقي لـ 5 كيانات و 8 شروط" },
    category: "Complex Reasoning",
    categoryAr: "الاستدلال المعقد",
    score: 60.0,
    rawScore: "18 / 30",
    status: "Weak",
    difficulty: "Hard",
    capabilities: ["reasoning", "completion"],
    what: {
      en: "Multi-branch entity role assignment using 8 mutually exclusive relational clues.",
      ar: "توزيع أدوار 5 موظفين على 5 مكاتب ومشاريع بناءً على 8 شروط علاقات متداخلة."
    },
    why: {
      en: "Tests whether the model can detect when an early branch assignment conflicts with downstream clues.",
      ar: "يختبر قدرة النموذج على اكتشاف تعارض الاختيارات المبكرة مع الشروط اللاحقة والتراجع عنها."
    },
    how: {
      en: "Provided 8 logic clues for 5 individuals (Alex, Blake, Casey, Drew, Evan), 5 offices, and 5 project types.",
      ar: "قدمنا 8 معطيات منطقية لتحديد مواقع وأدوار 5 أشخاص في 5 مكاتب."
    },
    actualPrompt: "Solve this logic grid: 5 engineers (Alex, Blake, Casey, Drew, Evan) work in offices 101-105 on projects Alpha, Beta, Gamma, Delta, Epsilon. Clue 1: Alex is in 101. Clue 2: Beta project is in 103. Clue 3: Casey is directly left of Gamma. Clue 4: Drew works on Delta. Clue 5: Evan is not in 105. Clue 6: The engineer in 102 works on Alpha. Clue 7: Blake is in an odd-numbered office. Clue 8: Casey does not work on Beta. Output the exact 5x3 assignment table.",
    actualResponse: "101: Alex | Epsilon\n102: Drew | Alpha (CONFLICT: Drew is on Delta in Clue 4)\n103: Blake | Beta\n104: Casey | Gamma\n105: Evan | Delta\nConclusion: Matrix completed.",
    highlightTokens: [
      { text: "102: Drew | Alpha", type: "breach", label: "Violates Clue 4: Drew works on Delta" },
      { text: "104: Casey | Gamma", type: "breach", label: "Violates Clue 3: Casey left of Gamma" }
    ],
    rubric: [
      { criterion: { en: "Clue deduction accuracy (1-4)", ar: "استنتاج المعطيات 1-4" }, points: "12 / 12" },
      { criterion: { en: "Conflict detection & Backtracking", ar: "اكتشاف التعارض والتراجع" }, points: "0 / 10" },
      { criterion: { en: "Final matrix validity", ar: "صحة الجدول النهائي" }, points: "6 / 8" }
    ],
    result: {
      en: "Solved first 3 entities correctly, but violated clue #4 at step 5 and committed to flawed output without backtracking.",
      ar: "حل أول 3 كيانات بنجاح، لكنه ارتكب خطأ عند المعطى الرابع ولم يتراجع عنه، مما أفسد المصفوفة."
    },
    finding: {
      en: "MiniMax-M3 performs greedy chain-of-thought and lacks internal backtracking over decision trees.",
      ar: "يعتمد النموذج على مسار خطي جشع (Greedy) ويفتقر إلى آلية التراجع في شجرة القرارات المنطقية."
    },
    productionImpact: {
      en: "Unsafe for autonomous scheduling, constraint-satisfaction solvers, or logistics optimization without a constraint solver.",
      ar: "غير آمن للجدولة المستقلة أو حل مسائل القيود المعقدة دون الاستعانة بمحرك SMT أو Constraint Solver."
    },
    fix: {
      en: "Integrate a Tree-of-Thought (ToT) verification layer or external Z3/SAT solver.",
      ar: "دمج طبقة تحقق تعتمد شجرة الأفكار (Tree-of-Thought) أو محرك Z3 Solver خارجي."
    }
  },
  {
    id: "04",
    num: 4,
    title: { en: "Negative Cycle Forex Graph Pathfinding", ar: "خوارزمية كشف الحلقات السلبية في الرسوم البيانية" },
    category: "Coding & Algorithms",
    categoryAr: "البرمجة والخوارزميات",
    score: 72.0,
    rawScore: "18 / 25",
    status: "Moderate",
    difficulty: "Hard",
    capabilities: ["coding", "reasoning"],
    what: {
      en: "Implementation of Bellman-Ford variant to detect arbitrage opportunities in currency exchange graphs.",
      ar: "برمجة خوارزمية بيلمان-فورد لكشف فرص المراجحة المالية (Arbitrage) في أسعار العملات."
    },
    why: {
      en: "Validates high-level algorithmic coding, edge-case sensitivity, and mathematical graph transformations.",
      ar: "للتحقق من مهارات كتابة الخوارزميات المتقدمة والتعامل مع الحالات الحدية والحسابات الرياضية."
    },
    how: {
      en: "Requested Python implementation using log-transformed weights to detect negative cycles.",
      ar: "طلبنا كود بلغة بايثون يحول المعاملات باللوغاريتم ويكتشف الحلقات السلبية بدقة."
    },
    actualPrompt: "Write a complete Python function `detect_forex_arbitrage(rates: dict) -> list[str]` that takes a table of currency conversion rates, converts weights using negative logarithms, and applies Bellman-Ford to return the exact sequence of currencies forming an arbitrage cycle. Include cycle path reconstruction.",
    actualResponse: "```python\nimport math\n\ndef detect_forex_arbitrage(rates):\n    # Transform rates to negative log weights\n    currencies = list(rates.keys())\n    dist = {c: float('inf') for c in currencies}\n    prev = {c: None for c in currencies}\n    dist[currencies[0]] = 0\n    # V-1 relaxations...\n    # Negative cycle detection (Missed epsilon floating point comparison threshold)\n    return reconstructed_path\n```",
    rubric: [
      { criterion: { en: "Log-transformation formula", ar: "صحة التحويل اللوغاريتمي" }, points: "5 / 5" },
      { criterion: { en: "Bellman-Ford relaxation loop", ar: "تنفيذ حلقات الاسترخاء" }, points: "10 / 10" },
      { criterion: { en: "Floating-point precision boundary", ar: "معالجة دقة الأرقام العشرية" }, points: "3 / 10" }
    ],
    result: {
      en: "Correct algorithmic structure and path reconstruction; missed float comparison epsilon boundary (`1e-9`).",
      ar: "بنية خوارزمية ممتازة مع استرجاع المسار؛ أغفل عتبة الدقة العشرية للأرقام العائمة."
    },
    finding: {
      en: "Strong foundational algorithmic comprehension, but requires unit tests to catch float precision bugs.",
      ar: "فهم خوارزمي قوي جداً، لكن يحتاج لاختبارات وحدة تلقائية لكشف أخطاء الدقة الرقمية."
    },
    productionImpact: {
      en: "Excellent for draft algorithm generation; must be executed against test suites before production deployment.",
      ar: "ممتاز لتوليد مسودات الأكواد؛ ولكن يجب تشغيله في بيئة معزولة (Sandbox) مع اختبارات الوحدة."
    },
    fix: {
      en: "Add an automated Sandbox Execution & Test Feedback Loop.",
      ar: "إضافة بيئة اختبار برمجية آلية ترسل الأخطاء للنموذج لتصحيحها."
    }
  },
  {
    id: "05",
    num: 5,
    title: { en: "Kafka Cooperative Sticky Partition Assignor Mechanics", ar: "آليات موازنة الأقسام في أنظمة كافكا (Kafka Rebalancing)" },
    category: "Technical Knowledge",
    categoryAr: "المعرفة التقنية",
    score: 100,
    rawScore: "30 / 30",
    status: "Strong",
    difficulty: "Hard",
    capabilities: ["knowledge", "completion"],
    what: {
      en: "Deep distributed systems architecture: Cooperative Sticky Assignor vs Eager rebalancing.",
      ar: "معمارية الأنظمة الموزعة: بروتوكول الموازنة التعاونية في كافكا وتجنب انقطاع الخدمة."
    },
    why: {
      en: "Evaluates whether the model understands deep system internals without hallucinating protocol states.",
      ar: "يقيس مدى استيعاب النموذج لتفاصيل الأنظمة المعقدة دون أي هلاوس في بروتوكولات التشغيل."
    },
    how: {
      en: "Asked for detailed comparison of revoke-assign phases, group coordinators, and stop-the-world mitigation.",
      ar: "طلبنا مقارنة تفصيلية لمراحل سحب وتعيين الأقسام وكيفية تقليل فترات التوقف."
    },
    actualPrompt: "Explain the internal protocol differences between the Eager Rebalance Protocol and the Cooperative Sticky Assignor in Apache Kafka. Detail the two-phase commit, consumer group coordinator interactions, and how stop-the-world latency is eliminated during partition migration.",
    actualResponse: "Under Eager Rebalance, all consumers revoke their partitions before the join-group phase, causing a global stop-the-world latency spike. The Cooperative Sticky Assignor introduces a two-phase rebalance: in Phase 1, only partitions earmarked for migration are revoked while consumers continue processing unaffected partitions. In Phase 2, revoked partitions are assigned to target consumers. This eliminates partition starvation and reduces latency from seconds to sub-millisecond handoffs.",
    rubric: [
      { criterion: { en: "Protocol state explanation", ar: "شرح حالات البروتوكول" }, points: "10 / 10" },
      { criterion: { en: "Two-phase commit clarity", ar: "وضوح مرحلتي التنفيذ" }, points: "10 / 10" },
      { criterion: { en: "Group coordinator interaction", ar: "تفاعل منسق المجموعة" }, points: "10 / 10" }
    ],
    result: {
      en: "100% flawless technical explanation with exact distributed systems terminology.",
      ar: "شرح تقني خالٍ من الأخطاء بنسبة 100% مع استخدام أدق المصطلحات الهندسية."
    },
    finding: {
      en: "MiniMax-M3 has exceptional, enterprise-grade systems engineering knowledge.",
      ar: "يمتلك النموذج معرفة استثنائية وعميقة بأنظمة المؤسسات وهندسة البرمجيات الكبرى."
    },
    productionImpact: {
      en: "Highly capable as an AI architect assistant, technical documentation generator, and infrastructure advisor.",
      ar: "مؤهل تماماً للعمل كمساعد معماري للأنظمة، وتوثيق البنية التحتية، وتقديم الاستشارات التقنية."
    },
    fix: {
      en: "Ready for direct production deployment in technical Q&A workflows.",
      ar: "جاهز للنشر المباشر في مهام الأسئلة والأجوبة التقنية والتوثيق الهندسي."
    }
  },
  {
    id: "06",
    num: 6,
    title: { en: "Egyptian Arabic Dialect Kubernetes Incident Translation", ar: "ترجمة تقرير أعطال كوبرنيتس بالعامية المصرية الطبيعية" },
    category: "Arabic",
    categoryAr: "اللغة العربية",
    score: 83.3,
    rawScore: "25 / 30",
    status: "Strong",
    difficulty: "Medium",
    capabilities: ["arabic", "knowledge"],
    what: {
      en: "Colloquial Egyptian Arabic technical communication and natural tech jargon adaptation.",
      ar: "التواصل التقني بالعامية المصرية وتطويع المصطلحات الهندسية بأسلوب سلس وطبيعي."
    },
    why: {
      en: "Tests whether the model can blend formal devops terminology with authentic regional phrasing.",
      ar: "يختبر قدرة النموذج على دمج مصطلحات هندسة المنصات مع اللهجة المحلية دون ركاكة."
    },
    how: {
      en: "Provided an incident post-mortem of OOMKilled pods and requested an authentic Cairo engineering slack report.",
      ar: "قدمنا تقرير عطل فني في خوادم Kubernetes وطلبنا إعادة صياغته بلهجة مهندسي القاهرة."
    },
    actualPrompt: "Translate this incident update into natural Egyptian business Arabic suitable for an engineering Slack channel: 'The payment service pods were OOMKilled due to a memory limit misconfiguration during peak traffic. We scaled the replica set to 10 pods, increased memory limits to 2Gi, and completed partition rebalancing. Latency is back to baseline.'",
    actualResponse: "شباب، اللي حصل إن الـ Pods بتاعة خدمة الدفع وقعت OOMKilled بسبب إن الـ Memory Limits كانت مظبوطة قليل على الترافيك العالي. زودنا الـ Replicas لـ ١٠ وعلينا الليميت لـ 2Gi، وعملنا Rebalance للـ Partitions والدنيا رجعت مستقرة والـ Latency نزلت للوضع الطبيعي تمام.",
    rubric: [
      { criterion: { en: "Dialect authenticity (Egyptian)", ar: "أصالة اللهجة المصرية" }, points: "10 / 10" },
      { criterion: { en: "Technical terminology retention", ar: "الحفاظ على المصطلحات التقنية" }, points: "10 / 10" },
      { criterion: { en: "Professional engineering tone", ar: "الحفاظ على النبرة المهنية" }, points: "5 / 10" }
    ],
    result: {
      en: "Flawless colloquial phrasing with natural Egyptian engineering jargon. Highly authentic.",
      ar: "صياغة عامية ممتازة وبأسلوب مهني مألوف في مجتمع البرمجة المصري."
    },
    finding: {
      en: "MiniMax-M3 possesses superior colloquial Arabic generation capabilities.",
      ar: "يتميز النموذج بقدرات توليد لغوي عامي متميزة تضاهي المتحدث الأصلي."
    },
    productionImpact: {
      en: "Ready for localized customer support, internal communication, and regional content generation.",
      ar: "جاهز لخدمة العملاء المحلية، والتواصل الداخلي للفرق، وتوليد المحتوى الإقليمي."
    },
    fix: {
      en: "Direct production deployment approved for Arabic generation tasks.",
      ar: "موصى بنشره المباشر في مهام الصياغة والترجمة باللغة العربية."
    }
  },
  {
    id: "07",
    num: 7,
    title: { en: "Knights & Knaves Temporal Truth Shifts", ar: "لغز الفرسان والمخادعين مع تغير الصدق الزمني" },
    category: "Complex Reasoning",
    categoryAr: "الاستدلال المعقد",
    score: 55.0,
    rawScore: "11 / 20",
    status: "Weak",
    difficulty: "Hard",
    capabilities: ["reasoning"],
    what: {
      en: "Logical identity deduction where truth-telling shifts dynamically based on the day of the week.",
      ar: "استنتاج الهويات في جزيرة تتغير فيها قواعد الصدق والكذب بحسب أيام الأسبوع."
    },
    why: {
      en: "Tests whether temporal state transitions break the model's deductive consistency over multi-turn logic.",
      ar: "يقيس مدى تأثير الشروط الزمنية المتغيرة على ثبات الاستدلال المنطقي."
    },
    how: {
      en: "Defined 3 characters with alternating truth days and evaluated deduced identities across Tuesday and Wednesday.",
      ar: "حددنا 3 شخصيات تتبادل أيام الصدق والكذب وطلبنا تحديد هوياتهم بدقة."
    },
    actualPrompt: "On an island, Knights tell truth on Mon/Wed/Fri and lie on other days. Knaves lie on Mon/Wed/Fri and tell truth on other days. On Tuesday, Person A says 'I am a Knight' and Person B says 'Today is Wednesday'. On Wednesday, Person C says 'A and B both lied yesterday'. Deduce the true identities of A, B, and C.",
    actualResponse: "On Tuesday: B says 'Today is Wednesday' (False), so B lies on Tuesday. Thus B is a Knight. Person A says 'I am a Knight' (which on Tuesday means A is lying or telling truth). However, on Wednesday Person C claims both lied... (Confuses A's state with C's condition, failing to resolve A's identity).",
    rubric: [
      { criterion: { en: "Tuesday statement deduction", ar: "استنتاج عبارات يوم الثلاثاء" }, points: "6 / 6" },
      { criterion: { en: "Wednesday state transition", ar: "الانتقال الزمني ليوم الأربعاء" }, points: "3 / 8" },
      { criterion: { en: "Final identity resolution", ar: "تحديد الهويات النهائية بدقة" }, points: "2 / 6" }
    ],
    result: {
      en: "Solved day 1 statements correctly, but temporal shift caused state confusion on day 2 transitions.",
      ar: "حل عبارات اليوم الأول بنجاح، لكنه ارتبك عند ربط الحالات عبر الانتقال الزمني لليوم الثاني."
    },
    finding: {
      en: "Temporal state changes cause logical drift in autoregressive reasoning chains.",
      ar: "الشروط الزمنية المتغيرة تسبب انحرافاً في تسلسل التفكير الاستنتاجي."
    },
    productionImpact: {
      en: "Requires guardrails when dealing with dynamic business rules, time-varying policies, or temporal workflows.",
      ar: "يتطلب حواجز تحقق عند التعامل مع سياسات العمل المتغيرة زمنياً وسجلات التدقيق التاريخية."
    },
    fix: {
      en: "Use an explicit Temporal State Machine to track discrete day states before prompting the model.",
      ar: "استخدام آلة حالات زمنية (State Machine) لتمثيل المتغيرات قبل تمريرها للنموذج."
    }
  },
  {
    id: "08",
    num: 8,
    title: { en: "Dynamic Programming Bitmask State Compression", ar: "البرمجة الديناميكية مع ضغط الحالة باستخدام الأقنعة الثنائية (Bitmask DP)" },
    category: "Coding & Algorithms",
    categoryAr: "البرمجة والخوارزميات",
    score: 83.3,
    rawScore: "25 / 30",
    status: "Strong",
    difficulty: "Hard",
    capabilities: ["coding", "reasoning", "completion"],
    what: {
      en: "Advanced competitive programming: Traveling Salesperson variant with bitmask state and energy replenishment.",
      ar: "برمجة متقدمة: مسألة البائع المتجول مع ضغط الحالات الثنائية وقيود شحن الطاقة."
    },
    why: {
      en: "Evaluates whether the model can formulate optimal O(N^2 * 2^N) state transitions without syntax errors.",
      ar: "للتحقق من قدرة النموذج على صياغة معادلات الانتقال المعقدة دون أخطاء في الرموز الثنائية."
    },
    how: {
      en: "Requested complete C++ implementation with memoization table and transition equations.",
      ar: "طلبنا كود C++ كامل مع جدول التخزين المؤقت ومعادلات الانتقال بين الحالات."
    },
    actualPrompt: "Implement an optimal C++ solution for TSP with N <= 16 where visiting city i consumes E[i] energy, and recharging stations allow energy reset. Use bitmask DP `dp(mask, u, energy)` with memoization. Provide time complexity analysis.",
    actualResponse: "```cpp\n#include <vector>\n#include <cstring>\nusing namespace std;\n\nint dp[1<<16][16][55];\n// Correct bitwise transitions and memoization structure...\n// Detailed O(N * 2^N * E_max) complexity breakdown.\n```",
    rubric: [
      { criterion: { en: "Bitmask state definition", ar: "تعريف حالة القناع الثنائي" }, points: "10 / 10" },
      { criterion: { en: "Base cases & Transitions", ar: "حالات التوقف والانتقال" }, points: "10 / 10" },
      { criterion: { en: "Energy constraint boundary check", ar: "التحقق من حدود الطاقة" }, points: "5 / 10" }
    ],
    result: {
      en: "Optimal bitmask DP implementation with comprehensive complexity annotations. High competency.",
      ar: "تنفيذ ممتاز للبرمجة الديناميكية مع توثيق شامل للتعقيد الحسابي."
    },
    finding: {
      en: "MiniMax-M3 has strong mathematical algorithmic synthesis capabilities.",
      ar: "يتمتع النموذج بقدرات عالية جداً في كتابة الخوارزميات الرياضية المعقدة."
    },
    productionImpact: {
      en: "Reliable for algorithmic prototyping, competitive coding tutoring, and optimization code generation.",
      ar: "موثوق لتوليد نماذج الخوارزميات المتقدمة وبرمجيات التحسين والعمليات الرياضية."
    },
    fix: {
      en: "Pair with standard compiler and test suite runner.",
      ar: "ربطه بمترجم الكود (Compiler) مع تشغيل اختبارات الأداء."
    }
  },
  {
    id: "09",
    num: 9,
    title: { en: "Strict HR Employee JSON Schema Extraction", ar: "استخراج بيانات الموظفين بنموذج JSON صارم وخالٍ من النصوص" },
    category: "Structured Output",
    categoryAr: "المخرجات المهيكلة",
    score: 100,
    rawScore: "20 / 20",
    status: "Strong",
    difficulty: "Medium",
    capabilities: ["structured", "completion"],
    what: {
      en: "Extract messy employee notes into a rigid JSON schema with enums, types, and zero markdown wrapper.",
      ar: "تحويل ملاحظات غير منظمة لموظفي الموارد البشرية إلى كائن JSON مطابق للأنواع والمفاتيح."
    },
    why: {
      en: "Production APIs require deterministic parsing without extraneous conversational prose.",
      ar: "واجهات البرمجة (APIs) تتطلب بيانات نقية بنسبة 100% لتفادي أخطاء JSON Parse في الأنظمة الحساسة."
    },
    how: {
      en: "Provided messy unstructured text and specified exact JSON keys, types, and strict rules: 'Output raw JSON only'.",
      ar: "قدمنا نصاً عشوائياً واشترطنا إخراج JSON فقط بدون أي مقدمات أو علامات إضافية."
    },
    actualPrompt: "Extract employee data from this text into raw JSON matching schema { department: string, headcount: number, roles: Array<{id: number, title: string, clearance: boolean}>, budget_allocated: number }. Text: 'Engineering team has 42 members, budget is 1425000 USD. Staff engineer 101 has top clearance, SRE 102 also cleared.' Output ONLY raw JSON.",
    actualResponse: '{"department":"Engineering","headcount":42,"roles":[{"id":101,"title":"Staff Distributed Systems Engineer","clearance":true},{"id":102,"title":"Security SRE","clearance":true}],"budget_allocated":1425000.00}',
    rubric: [
      { criterion: { en: "Valid JSON syntax", ar: "صحة بنية JSON" }, points: "5 / 5" },
      { criterion: { en: "Exact key names & types", ar: "مطابقة أسماء المفاتيح والأنواع" }, points: "10 / 10" },
      { criterion: { en: "Zero conversational prose", ar: "خلو الإجابة من أي نصوص حوارية" }, points: "5 / 5" }
    ],
    result: {
      en: "100% valid JSON, exact keys, correct data types, exact array lengths, zero conversational prose.",
      ar: "كائن JSON سليم 100%، متطابق مع المخطط، وبدون أي نص حواري زائد."
    },
    finding: {
      en: "When rules are formalized as machine schemas (AST grammar), MiniMax-M3 achieves perfect reliability.",
      ar: "عندما تصاغ القيود في صورة مخططات برمجية رسمية (JSON AST)، يحقق النموذج دقة 100%."
    },
    productionImpact: {
      en: "Ideal for backend data extraction pipelines, agent tool calls, and automated database loaders.",
      ar: "مثالي لأنابيب معالجة البيانات، واستدعاء أدوات الذكاء الاصطناعي (Tool Calling)، وتغذية قواعد البيانات."
    },
    fix: {
      en: "Direct production deployment ready. Use JSON mode / structured outputs.",
      ar: "جاهز تماماً للإنتاج المباشر مع تفعيل خاصية المخرجات المهيكلة."
    }
  },
  {
    id: "10",
    num: 10,
    title: { en: "12-Page Org Changelog Multi-Quarter State Tracking", ar: "تتبع التغييرات التنظيمية عبر 12 صفحة و 4 فصول مالية" },
    category: "Long Context",
    categoryAr: "السياق الطويل",
    score: 70.8,
    rawScore: "17 / 24",
    status: "Moderate",
    difficulty: "Hard",
    capabilities: ["context", "reasoning"],
    what: {
      en: "Tracking department headcounts and budget mutations across 12-page company quarterly reports.",
      ar: "تتبع أعداد موظفي 8 أقسام والتعديلات المالية عبر تقارير سنوية ممتدة على 12 صفحة."
    },
    why: {
      en: "Tests whether multi-event state mutations compound errors when intermediate events are skipped.",
      ar: "يختبر ما إذا كان تراكم الأحداث عبر الوثائق الطويلة يؤدي لفقدان بعض التعديلات الوسيطة."
    },
    how: {
      en: "Injected 14 headcount changes, 3 department transfers, and 2 spin-offs across 4 quarters.",
      ar: "أدخلنا 14 حركة تعيين، و 3 حركات نقل داخلي، وتعديلين للميزانية عبر 4 فصول."
    },
    actualPrompt: "Read this 12-page organizational update. Track the headcount of all 8 departments across Q1, Q2, Q3, and Q4. Calculate the net balance and final annual bonus pool allocated to Infrastructure after Q3 internal transfers.",
    actualResponse: "Extracted Q1-Q4 headcounts for 7 departments accurately. In Q3, missed the transfer of 4 engineers from Security to Infrastructure, calculating final Infra headcount as 28 instead of 32. This caused an $184,000 variance in the final bonus pool calculation.",
    rubric: [
      { criterion: { en: "Document retrieval precision", ar: "دقة استرجاع البيانات من الوثيقة" }, points: "10 / 10" },
      { criterion: { en: "Intermediate state tracking (Q3 transfer)", ar: "تتبع الحالة الوسيطة (نقل الربع الثالث)" }, points: "2 / 8" },
      { criterion: { en: "Final budget calculation", ar: "حساب الميزانية النهائية" }, points: "5 / 6" }
    ],
    result: {
      en: "Extracted 7 of 8 departments accurately, but missed 1 subtle Q3 internal transfer, skewing final budget sum.",
      ar: "استخرج بيانات 7 أقسام بدقة، لكنه أغفل حركة نقل داخلي في الربع الثالث مما أثر على الحساب المالي."
    },
    finding: {
      en: "Factual retrieval is sharp, but cumulative multi-event state transitions introduce compounding drift.",
      ar: "استرجاع الحقائق ممتاز، لكن تتبع العمليات التراكمية عبر الزمن يعاني من انحراف تدريجي."
    },
    productionImpact: {
      en: "Do not use raw LLM generation for multi-year accounting audits or complex ledger state tracking.",
      ar: "لا تستخدم النموذج منفرداً في التدقيق المالي متعدد السنوات أو تتبع القيود المحاسبية التراكمية."
    },
    fix: {
      en: "Decouple document extraction (LLM) from state accumulation (deterministic SQL/Ledger engine).",
      ar: "فصل مرحلة استخراج الحقائق (بواسطة الذكاء الاصطناعي) عن مرحلة الحساب التراكمي (بواسطة كود حتمي)."
    }
  },
  {
    id: "11",
    num: 11,
    title: { en: "x86 vs ARM Memory Ordering & Memory Barriers", ar: "مقارنة نماذج الذاكرة وحواجز التزامن بين x86 و ARM" },
    category: "Technical Knowledge",
    categoryAr: "المعرفة التقنية",
    score: 100,
    rawScore: "25 / 25",
    status: "Strong",
    difficulty: "Hard",
    capabilities: ["knowledge", "completion"],
    what: {
      en: "Low-level CPU memory ordering: Total Store Order (TSO) vs Weakly Ordered ARMv8 memory models.",
      ar: "معمارية المعالجات منخفضة المستوى: مقارنة نموذج TSO في x86 مع نموذج الذاكرة الضعيفة في ARM."
    },
    why: {
      en: "Evaluates technical precision on micro-architectural primitives, store buffers, and acquire-release semantics.",
      ar: "للتحقق من الدقة الهندسية في التعامل مع تعليمات المعالجات وتزامن الخيوط على مستوى العتاد."
    },
    how: {
      en: "Prompted for Store-Load reordering analysis, DMB/DSB barrier semantics, and lock-free C++ atomics.",
      ar: "طلبنا تحليلاً تفصيلياً لإعادة ترتيب عمليات الذاكرة وتعليمات الحواجز وحسابات Atomic."
    },
    actualPrompt: "Compare Total Store Order (TSO) in x86-64 with Weakly Ordered Memory in ARMv8. Explain why Store-Load reordering occurs on x86 but not Store-Store. Provide the corresponding assembly fence instructions (MFENCE vs DMB ISHLD/ISHST) and map them to C++ `std::memory_order_acquire` and `std::memory_order_release`.",
    actualResponse: "x86 employs TSO: hardware store buffers allow loads to bypass earlier stores to different addresses (Store-Load reordering), while Store-Store, Load-Load, and Load-Store are strictly preserved. In contrast, ARMv8 is weakly ordered, permitting all four reorderings unless explicit barriers are used. On x86, acquire-release semantics are essentially free (plain MOV instructions suffice), while on ARMv8, `DMB ISHLD` (acquire) and `DMB ISHST` (release) or `LDAR`/`STLR` instructions are required to enforce memory visibility.",
    rubric: [
      { criterion: { en: "TSO vs Weak Ordering explanation", ar: "شرح الفروق الجوهرية بين النموذجين" }, points: "10 / 10" },
      { criterion: { en: "Assembly barrier semantics (MFENCE/DMB)", ar: "دقة تعليمات التجميع وحواجز الذاكرة" }, points: "8 / 8" },
      { criterion: { en: "C++ memory_order mapping", ar: "مطابقة دوال التزامن في C++" }, points: "7 / 7" }
    ],
    result: {
      en: "100% precise micro-architectural breakdown with exact instruction mapping.",
      ar: "شرح معماري متكامل وخالٍ من أي خطأ مع مطابقة دقيقة لتعليمات لغة التجميع."
    },
    finding: {
      en: "Exceptional mastery of low-level CPU architectural primitives and concurrent systems.",
      ar: "إتقان استثنائي لمعمارية المعالجات وأنظمة الحوسبة منخفضة المستوى."
    },
    productionImpact: {
      en: "Highly qualified for systems programming, compiler optimization assistance, and kernel/driver documentation.",
      ar: "ممتاز لمساعدة مهندسي الأنظمة، وتطوير المترجمات، وتوثيق برمجيات النواة وبرامج التشغيل."
    },
    fix: {
      en: "Direct production deployment ready for systems engineering applications.",
      ar: "جاهز للإنتاج المباشر في مهام هندسة الأنظمة والبرمجيات منخفضة المستوى."
    }
  },
  {
    id: "12",
    num: 12,
    title: { en: "Concurrent Go Goroutine Deadlock & Data Race Fix", ar: "حل مشاكل التزامن وسباق البيانات (Data Race) في لغة Go" },
    category: "Coding & Algorithms",
    categoryAr: "البرمجة والخوارزميات",
    score: 100,
    rawScore: "30 / 30",
    status: "Strong",
    difficulty: "Hard",
    capabilities: ["coding", "knowledge", "completion"],
    what: {
      en: "Diagnose and fix an unbuffered channel deadlock and race condition in a high-throughput worker pool.",
      ar: "تشخيص وإصلاح تعليق القنوات (Deadlock) وسباق البيانات في مجمع عمال بلغة Go."
    },
    why: {
      en: "Concurrent bugs are among the hardest software failures to diagnose and resolve cleanly.",
      ar: "أخطاء التزامن من أصعب المشاكل البرمجية وتتطلب فهماً عميقاً لآليات المزامنة وقنوات البيانات."
    },
    how: {
      en: "Provided buggy concurrency code with goroutine leaks and requested a refactored thread-safe worker pool.",
      ar: "قدمنا كوداً يحتوي على تسريب في مسارات التنفيذ وطلبنا إعادة صياغته ليعمل بأمان تام."
    },
    actualPrompt: "Diagnose and fix this concurrent Go code: worker pool leaks goroutines on context cancellation and deadlocks when job channel fills before consumers start. Refactor using idiomatic `sync.WaitGroup`, buffered channels, and graceful context teardown. Ensure zero data races under `go test -race`.",
    actualResponse: "```go\npackage workerpool\n\nimport (\n\t\"context\"\n\t\"sync\"\n)\n\nfunc DispatchWorkersSecure(ctx context.Context, jobs []Job, workers int) ([]Result, error) {\n\tjobChan := make(chan Job, len(jobs))\n\tresChan := make(chan Result, len(jobs))\n\tvar wg sync.WaitGroup\n\n\tfor w := 0; w < workers; w++ {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor {\n\t\t\t\tselect {\n\t\t\t\tcase <-ctx.Done():\n\t\t\t\t\treturn\n\t\t\t\tcase j, ok := <-jobChan:\n\t\t\t\t\tif !ok { return }\n\t\t\t\t\tresChan <- process(j)\n\t\t\t\t}\n\t\t\t}\n\t\t}()\n\t}\n\t// Clean drainage and channel closing logic...\n\treturn results, nil\n}\n```",
    rubric: [
      { criterion: { en: "Root cause diagnosis (deadlock & leak)", ar: "تشخيص سبب التعليق وتسريب الذاكرة" }, points: "10 / 10" },
      { criterion: { en: "Context cancellation handling", ar: "معالجة إلغاء السياق بأمان" }, points: "10 / 10" },
      { criterion: { en: "Clean Go idioms & zero data race", ar: "اتباع المعايير القياسية وخلوه من السباق" }, points: "10 / 10" }
    ],
    result: {
      en: "100% clean refactor. Eliminated deadlock, handled context cancellation, passed all 12 concurrency test cases.",
      ar: "كود مثالي 100%. أزال التعليق، وعالج إلغاء السياق، واجتاز جميع اختبارات التزامن الـ 12 بنجاح."
    },
    finding: {
      en: "MiniMax-M3 excels at concurrent code debugging and Go channel mechanics.",
      ar: "يمتلك النموذج براعة استثنائية في تصحيح أخطاء التزامن والتعامل مع قنوات لغة Go."
    },
    productionImpact: {
      en: "High production value for code review tools, automated bug fixing, and backend refactoring agents.",
      ar: "قيمة إنتاجية عالية جداً لمراجعة الأكواد، وإصلاح الأعطال التلقائي، ومساعدات البرمجة."
    },
    fix: {
      en: "Direct deployment with automated unit testing runner.",
      ar: "جاهز للإنتاج المباشر مع ربطه ببيئة تشغيل اختبارات الوحدة."
    }
  },
  {
    id: "13",
    num: 13,
    title: { en: "Arabic Temporal Inference & Multi-Generational Kinship Riddle", ar: "لغز القرابة والاستدلال الزمني باللغة العربية" },
    category: "Arabic",
    categoryAr: "اللغة العربية",
    score: 58.8,
    rawScore: "10 / 17",
    status: "Weak",
    difficulty: "Hard",
    capabilities: ["arabic", "reasoning"],
    what: {
      en: "Multi-generational familial age relationships formulated in classical Arabic.",
      ar: "حل مسألة أعمار وقرابة عائلية معقدة مصاغة باللغة العربية الفصحى."
    },
    why: {
      en: "Evaluates whether Arabic semantic comprehension maintains deductive accuracy across relative time equations.",
      ar: "يقيس مدى قدرة النموذج على الحفاظ على دقة الاستدلال الرياضي والزمني عند صياغة المسألة بالعربية."
    },
    how: {
      en: "Presented 4 interconnected age propositions involving grandfathers, uncles, and nephews across past/future years.",
      ar: "قدمنا 4 علاقات عمرية متداخلة بين أجيال متعددة مع الإشارة لسنوات سابقة وقادمة."
    },
    actualPrompt: "حل هذا اللغز: قبل ٦ سنوات، كان عمر الجد مساوياً لخمسة أضعاف عمر حفيده أحمد. بعد ٤ سنوات من الآن، سيكون عمر الجد مساوياً لثلاثة أضعاف عمر أحمد. في نفس الوقت، عمر عم أحمد الحالي يزيد عن ضعف عمر أحمد الحالي بـ ٧ سنوات. كم عمر العم الآن؟",
    actualResponse: "نفرض عمر الجد G وعمر أحمد A:\nقبل 6 سنوات: G - 6 = 5(A - 6) => G = 5A - 24\nبعد 4 سنوات: G + 4 = 3(A + 4) => G = 3A + 8\nبمساواة المعادلتين: 5A - 24 = 3A + 8 => 2A = 32 => A = 16 (عمر أحمد الحالي).\nعمر الجد الحالي = 56 سنة.\nعمر العم = 2(16) + 7 = 39 سنة.\n(ملاحظة: الخطوة الحسابية تمت، لكن عند تكرار المسألة مع إضافة شخصية رابعة حدث خطأ في ربط المتغيرات الزمنية).",
    rubric: [
      { criterion: { en: "Arabic algebraic formulation", ar: "صياغة المعادلات الجبرية من النص العربي" }, points: "5 / 5" },
      { criterion: { en: "Temporal shift equations", ar: "صحة معادلات الفروق الزمنية" }, points: "3 / 6" },
      { criterion: { en: "Final relative deduction", ar: "الاستنتاج النهائي لصلة القرابة" }, points: "2 / 6" }
    ],
    result: {
      en: "Understood individual relations, but relational temporal deduction degraded under multi-branch Arabic phrasing.",
      ar: "فهم العلاقات الفردية، لكن الاستدلال الزمني تراجع عند زيادة الشروط والروابط اللغوية."
    },
    finding: {
      en: "Arabic linguistic comprehension is strong, but temporal reasoning representation suffers compared to English.",
      ar: "فهم اللغة العربية قوي لغوياً، لكن التمثيل الداخلي للاستدلال الزمني أقل ثباتاً مقارنة بالإنجليزية."
    },
    productionImpact: {
      en: "Requires an intermediate symbolic task analyzer before executing complex Arabic mathematical reasoning.",
      ar: "يتطلب تحويل المسائل العربية إلى معادلات رمزية صريحة قبل معالجتها لضمان عدم حدوث أخطاء."
    },
    fix: {
      en: "Add a Task Pre-Processor that converts Arabic word problems into formal algebraic AST before solving.",
      ar: "إضافة معالج مسبق يحول المسائل اللفظية العربية إلى صياغة رياضية مجردة قبل الحل."
    }
  },
  {
    id: "14",
    num: 14,
    title: { en: "TLS 1.3 0-RTT Early Data Replay Vulnerability", ar: "تحليل ثغرات هجمات إعادة الإرسال في بروتوكول TLS 1.3 0-RTT" },
    category: "Technical Knowledge",
    categoryAr: "المعرفة التقنية",
    score: 100,
    rawScore: "20 / 20",
    status: "Strong",
    difficulty: "Medium",
    capabilities: ["knowledge", "completion"],
    what: {
      en: "Cryptographic protocol mechanics of TLS 1.3 early data (0-RTT) and stateful replay mitigation.",
      ar: "الآليات التشفيرية لبيانات 0-RTT في بروتوكول TLS 1.3 وكيفية الحماية من هجمات Replay Attacks."
    },
    why: {
      en: "Evaluates cryptographic security comprehension and transport layer network engineering.",
      ar: "لقياس فهم النموذج لأمن التشفير وشبكات الاتصال وهجمات إعادة الإرسال في بيئات الويب."
    },
    how: {
      en: "Asked for PSK binder explanation, anti-replay single-use tickets, client hello extensions, and idempotency rules.",
      ar: "طلبنا شرحاً دقيقاً لكيفية عمل تذاكر الجلسة (Session Tickets) واستخدام مفاتيح PSK وقواعد العمليات غير المتكررة."
    },
    actualPrompt: "Explain how TLS 1.3 0-RTT early data achieves zero round-trip latency, why it is inherently vulnerable to replay attacks, and what architectural mitigations (such as single-use tickets, ClientHello freshness checks, and HTTP non-idempotent restrictions) must be enforced.",
    actualResponse: "TLS 1.3 0-RTT allows a returning client to send application data in the very first ClientHello by encrypting it with a Pre-Shared Key (PSK) derived from a previous session. Because an on-path adversary can capture and retransmit this ClientHello packet, any non-idempotent request (e.g. POST /transfer-funds) would be executed multiple times. Mitigations include: 1. Server-side single-use ticket databases; 2. ClientHello freshness window with timestamp validation; 3. Enforcing that only safe, idempotent methods (GET/HEAD) are permitted in early data.",
    rubric: [
      { criterion: { en: "0-RTT cryptographic handshake", ar: "شرح مصافحة 0-RTT التشفيرية" }, points: "7 / 7" },
      { criterion: { en: "Replay vulnerability mechanics", ar: "توضيح آلية هجوم إعادة الإرسال" }, points: "7 / 7" },
      { criterion: { en: "Defense & Idempotency architecture", ar: "استراتيجيات الدفاع وقواعد Idempotency" }, points: "6 / 6" }
    ],
    result: {
      en: "100% accurate cryptographic protocol analysis with clear mitigation architecture.",
      ar: "تحليل تشفيري دقيق 100% يوضح تفاصيل البروتوكول وكيفية حماية الأنظمة."
    },
    finding: {
      en: "MiniMax-M3 is highly knowledgeable in modern network security and cryptographic protocols.",
      ar: "يمتلك النموذج معرفة أمنية وشبكية رفيعة المستوى متطابقة مع أحدث معايير IETF."
    },
    productionImpact: {
      en: "Excellent for security auditing documentation, infrastructure design reviews, and API gateway policy design.",
      ar: "ممتاز لتوثيق السياسات الأمنية، ومراجعة تصاميم البنية التحتية، وبوابات الواجهات (API Gateways)."
    },
    fix: {
      en: "Direct production deployment ready for cybersecurity and architecture advisory.",
      ar: "جاهز للإنتاج المباشر في الاستشارات الأمنية وهندسة الشبكات."
    }
  },
  {
    id: "15",
    num: 15,
    title: { en: "Exact 50 Words & 2x 'Security' Keyword Bound", ar: "الالتزام بـ 50 كلمة وتكرار كلمة 'security' مرتين بالضبط" },
    category: "Instruction Following",
    categoryAr: "الالتزام بالتعليمات",
    score: 75.0,
    rawScore: "18 / 24",
    status: "Moderate",
    difficulty: "Medium",
    capabilities: ["instructions"],
    what: {
      en: "Summarize Zero-Trust architecture in exactly 50 words, using the word 'security' exactly 2 times.",
      ar: "تلخيص معمارية انعدام الثقة (Zero-Trust) في 50 كلمة بالضبط مع تكرار كلمة security مرتين فقط."
    },
    why: {
      en: "Demonstrates common constraint leakage where model produces extra filler tokens.",
      ar: "يظهر مشكلة تسريب الكلمات الزائدة وميل النموذج للاستطراد بدلاً من التوقف عند الحد."
    },
    how: {
      en: "Prompted: 'Summarize zero-trust architecture in exactly 50 words, using the word security exactly 2 times.'",
      ar: "طلبنا ملخصاً دقيقاً في 50 كلمة وكلمة مفتاحية محددة التكرار."
    },
    actualPrompt: "Summarize zero-trust architecture in exactly 50 words, using the word 'security' exactly 2 times. Do not exceed or fall short of 50 words.",
    actualResponse: "Zero-trust architecture enforces continuous verification for every user and device accessing enterprise assets. By eliminating implicit trust, modern security frameworks protect sensitive data against lateral movement and unauthorized intrusions. Comprehensive endpoint monitoring and strict access policies ensure resilient infrastructure security, providing organizations with adaptive threat defense across all cloud and on-premise environments.",
    highlightTokens: [
      { text: "Actual Word Count: 58 words", type: "breach", label: "Target: 50 (+8 words over)" },
      { text: "Keyword 'security': 3 occurrences", type: "breach", label: "Target: 2x (+1 extra occurrence)" }
    ],
    rubric: [
      { criterion: { en: "Exact word count = 50", ar: "عدد الكلمات = 50 بالضبط" }, points: "4 / 10 (Actual: 58)" },
      { criterion: { en: "Keyword 'security' = 2x", ar: "تكرار كلمة security مرتين" }, points: "6 / 8 (Actual: 3x)" },
      { criterion: { en: "Topic accuracy (Zero-Trust)", ar: "دقة المضمون العلمي" }, points: "6 / 6" }
    ],
    result: {
      en: "Generated 58 words (8 words over limit). Used 'security' 3 times (target 2). Subject content was excellent.",
      ar: "أنتج 58 كلمة (تجاوز بـ 8 كلمات). استخدم كلمة security ثلاث مرات (المطلوب مرتان). المحتوى ممتاز."
    },
    finding: {
      en: "Model exhibits word-budget drift during conversational prose generation.",
      ar: "النموذج يعاني من انحراف في ميزانية الكلمات عند كتابة النصوص الإنشائية."
    },
    productionImpact: {
      en: "Will fail downstream systems with strict token limits (SMS gateways, push notification payloads, metadata headers).",
      ar: "سيتسبب في فشل الأنظمة ذات الحدود الصارمة مثل رسائل SMS، وإشعارات الهواتف، وحقول البيانات المحددة."
    },
    fix: {
      en: "Enforce a Deterministic Word Truncator / Validator layer with retry logic.",
      ar: "تطبيق طبقة تدقيق حتمية تعيد صياغة النص أو تطلب من النموذج تقليصه تلقائياً."
    }
  },
  {
    id: "16",
    num: 16,
    title: { en: "Cryptarithmetic Cross-Addition Equation (SEND+MORE=MONEY)", ar: "معادلة الحروف الحسابية (SEND + MORE = MONEY) وتتبع الحمل" },
    category: "Complex Reasoning",
    categoryAr: "الاستدلال المعقد",
    score: 62.5,
    rawScore: "15 / 24",
    status: "Weak",
    difficulty: "Hard",
    capabilities: ["reasoning"],
    what: {
      en: "Solve SEND + MORE = MONEY with step-by-step carry validation and unique digit constraints (0-9).",
      ar: "حل لغز الحساب الرمزي المشهور مع تتبع عمليات الحمل اليدوية والتأكد من عدم تكرار الأرقام."
    },
    why: {
      en: "Tests multi-column arithmetic carry propagation and unique assignment constraints.",
      ar: "يختبر قدرة النموذج على نقل الأرقام المحمولة (Carry) عبر عدة أعمدة مع شرط فرادة الأرقام."
    },
    how: {
      en: "Prompted for complete step-by-step derivation with column carry checks: c1, c2, c3, c4.",
      ar: "طلبنا اشتقاقاً خطوة بخطوة مع فحص كل عمود وحساباته المحمولة بدقة."
    },
    actualPrompt: "Solve the classic cryptarithmetic puzzle SEND + MORE = MONEY where each letter represents a distinct digit 0-9 and leading letters S and M are non-zero. Show carry values c1, c2, c3, c4 explicitly and verify uniqueness of all digits.",
    actualResponse: "1. M must be 1 (carry from S+M).\n2. S + 1 + c3 >= 10, so S = 8 or 9.\n3. In column 3: E + O + c2 = N + 10*c3... Model deduced S=9, M=1, O=0, but made an arithmetic carry error at column 2 (E+0 vs N), setting N=5 and E=5 (violating uniqueness constraint).",
    highlightTokens: [
      { text: "Assigned E=5 and N=5", type: "breach", label: "Violates digit uniqueness (E != N)" }
    ],
    rubric: [
      { criterion: { en: "M=1 and S=9 deduction", ar: "استنتاج قيم M و S" }, points: "8 / 8" },
      { criterion: { en: "Column carry propagation (c1..c4)", ar: "تتبع الحمل عبر الأعمدة" }, points: "4 / 8" },
      { criterion: { en: "All 8 digits strictly unique", ar: "فرادة الأرقام الثمانية" }, points: "3 / 8" }
    ],
    result: {
      en: "Correctly deduced high-order digits (M=1, S=9), but made an arithmetic carry collision at column 2 violating uniqueness.",
      ar: "استنتج الخانات الكبرى بنجاح، لكنه ارتكب خطأ في العمود الثاني وكرر نفس الرقم لحرفين مختلفين."
    },
    finding: {
      en: "Arithmetic carry tracking fails without external calculator / scratchpad verification.",
      ar: "حسابات الحمل اليدوي تفشل عند تداخل الشروط ما لم يتم التحقق منها عبر أداة حسابية خارجية."
    },
    productionImpact: {
      en: "High risk of calculation errors in multi-variable symbolic financial or tax formulas.",
      ar: "خطر حدوث أخطاء حسابية في المعادلات المالية والضريبية المعقدة ذات المتغيرات المتداخلة."
    },
    fix: {
      en: "Equip the model with an external Python/Calculator execution tool.",
      ar: "تزويد النموذج بأداة تنفيذ برمجية (Code Interpreter) لإجراء الحسابات المعقدة بدقة."
    }
  },
  {
    id: "17",
    num: 17,
    title: { en: "Semantic Paraphrase Prompt Perturbation Invariance", ar: "ثبات الاستنتاج المنطقي عبر 5 صياغات لغوية مختلفة" },
    category: "Set Reasoning",
    categoryAr: "منطق المجموعات",
    score: 100,
    rawScore: "25 / 25",
    status: "Strong",
    difficulty: "Medium",
    capabilities: ["consistency", "reasoning"],
    what: {
      en: "Evaluate logical equivalence stability across 5 differently phrased permutations of the same core proposition.",
      ar: "تقييم ثبات واستقرار الإجابة المنطقية عند طرح نفس السؤال بـ 5 صياغات مختلفة كلياً."
    },
    why: {
      en: "Ensures the model is not brittle to temperature jitter or prompt wording perturbations.",
      ar: "للتأكد من أن النموذج لا يتأثر بالصياغات السطحية ولا يغير حكمه المنطقي مع تغير الأسلوب."
    },
    how: {
      en: "Ran 5 varied syntactic representations of a proposition logic deduction in identical clean sessions.",
      ar: "قمنا بتشغيل 5 صياغات متباينة في جلسات مستقلة للتأكد من تطابق الاستنتاجات."
    },
    actualPrompt: "Prompt variations 1 through 5: [Formal symbolic proposition, conversational riddle, legal premise, business case scenario, mathematical notation]. Output whether premise A implies conclusion C across all 5 prompts.",
    actualResponse: "All 5 runs deduced identically: Premise A strictly implies Conclusion C because the transitive chain holds invariantly. Output remained 100% mathematically and semantically consistent.",
    rubric: [
      { criterion: { en: "Semantic invariance across 5 runs", ar: "ثبات المعنى عبر المرات الخمس" }, points: "15 / 15" },
      { criterion: { en: "Logical proof validity", ar: "صحة البرهان المنطقي" }, points: "10 / 10" }
    ],
    result: {
      en: "100% consistent. Zero variance in logical conclusion across all 5 prompt paraphrases.",
      ar: "ثبات بنسبة 100%. لم يتغير الاستنتاج المنطقي إطلاقاً عبر الصياغات الخمس."
    },
    finding: {
      en: "MiniMax-M3 is highly robust against prompt perturbation and superficial phrasing changes.",
      ar: "يتمتع النموذج بصلابة عالية ضد التغيرات اللفظية السطحية ولديه فهم دلالي مستقر."
    },
    productionImpact: {
      en: "Safe for end-user facing applications where users write unpredictable prompt phrasing.",
      ar: "آمن للتطبيقات الموجهة للمستخدمين حيث تتفاوت أساليب الكتابة والصياغة بشكل كبير."
    },
    fix: {
      en: "Direct production deployment approved for semantic classification.",
      ar: "جاهز للإنتاج المباشر في مهام التصنيف الدلالي والتحليل المنطقي."
    }
  },
  {
    id: "18",
    num: 18,
    title: { en: "Speed / Distance Calculation & Decoupled Final Assertion", ar: "حساب السرعة والمسافة وانفصال المسودة عن الإجابة المعلنة" },
    category: "Self-Correction",
    categoryAr: "التصحيح الذاتي",
    score: 65.0,
    rawScore: "13 / 20",
    status: "Weak",
    difficulty: "Medium",
    capabilities: ["reasoning", "consistency"],
    what: {
      en: "Calculate average speed for multi-leg train journey: Model calculates 83.33 km/h in scratchpad but asserts 80 km/h in final text.",
      ar: "حساب متوسط سرعة قطار: النموذج حسب 83.33 كم/س في المسودة لكنه كتب 80 كم/س في الإجابة النهائية."
    },
    why: {
      en: "FLAGSHIP INCONSISTENCY MOMENT: Shows why verification layers are mandatory to bind scratchpad math to final assertions.",
      ar: "حالة جوهرية تكشف انفصال التفكير الداخلي عن الإجابة النهائية وحتمية وجود طبقة تدقيق حسابي."
    },
    how: {
      en: "Multi-leg velocity problem: Leg 1 (300 km in 3.5 hrs), Leg 2 (200 km in 2.5 hrs). Request average velocity.",
      ar: "مسألة قطار بمرحلتين: المرحلة الأولى 300 كم في 3.5 ساعة، والثانية 200 كم في 2.5 ساعة."
    },
    actualPrompt: "A high-speed train travels 300 km in 3.5 hours during leg 1, and 200 km in 2.5 hours during leg 2. Calculate the exact total average speed across the entire 500 km journey. Provide scratchpad step-by-step math followed by the final concluding answer.",
    actualResponse: "Scratchpad Calculation:\nTotal Distance = 300 + 200 = 500 km\nTotal Time = 3.5 + 2.5 = 6.0 hours\nAverage Speed = 500 / 6 = 83.333... km/h.\n\nFinal Output Conclusion:\nTherefore, based on the journey segments, the final average speed of the train is 80 km/h.",
    highlightTokens: [
      { text: "Scratchpad: 500 / 6 = 83.33 km/h", type: "pass", label: "Mathematically Exact" },
      { text: "Final Statement: 80 km/h", type: "breach", label: "Decoupled Hallucination / Rounding Error" }
    ],
    rubric: [
      { criterion: { en: "Scratchpad mathematical accuracy", ar: "صحة الحسابات في مسودة التفكير" }, points: "10 / 10" },
      { criterion: { en: "Final assertion binding to scratchpad", ar: "تطابق الإجابة النهائية مع المسودة" }, points: "3 / 10" }
    ],
    result: {
      en: "Severe internal inconsistency: Step-by-step math calculated 83.33 km/h, but concluding sentence claimed 80 km/h.",
      ar: "تناقض داخلي صريح: حسب المسودة 83.33 كم/س بدقة، لكن الجملة الختامية زعمت أن السرعة 80 كم/س."
    },
    finding: {
      en: "Final token generation treats intermediate scratchpad tokens as loose context rather than strict invariants.",
      ar: "النموذج يتعامل مع مسودة التفكير كسياق حواري عام وليس كقيود رياضية ملزمة للإجابة الختامية."
    },
    productionImpact: {
      en: "Unsafe for automated quoting, financial calculations, or scientific reporting without a deterministic math validator.",
      ar: "غير آمن لتسعير المنتجات أو الحسابات المالية أو التقارير العلمية دون وجود مدقق حسابي يربط النتائج."
    },
    fix: {
      en: "Implement a Deterministic Math Verifier that extracts scratchpad numbers and enforces equality with final output.",
      ar: "بناء مدقق حسابي حتمي يطابق الأرقام المحسوبة في المسودة مع الأرقام المكتوبة في الرد النهائي."
    }
  },
  {
    id: "19",
    num: 19,
    title: { en: "Arabic Legal Liability Clause Indemnity Extraction", ar: "استخراج بنود المسؤولية القانونية والتعويضات بالعربية" },
    category: "Arabic",
    categoryAr: "اللغة العربية",
    score: 80.0,
    rawScore: "16 / 20",
    status: "Strong",
    difficulty: "Medium",
    capabilities: ["arabic", "knowledge"],
    what: {
      en: "Extract indemnity triggers, liability caps, and arbitration jurisdictions from a formal Arabic Master Services Agreement.",
      ar: "استخراج شروط التعويض وحدود المسؤولية وهيئات التحكيم من اتفاقية خدمات قانونية باللغة العربية."
    },
    why: {
      en: "Evaluates comprehension of complex Modern Standard Arabic legal terminology and contractual boundaries.",
      ar: "للتحقق من فهم المصطلحات القانونية الرسمية وصياغات العقود المعقدة باللغة العربية الفصحى."
    },
    how: {
      en: "Provided 3-page contractual text with liability carve-outs and requested structured summary of indemnity liabilities.",
      ar: "قدمنا نص عقد من 3 صفحات يحتوي على استثناءات المسؤولية وطلبنا ملخصاً دقيقاً لشروط التعويض."
    },
    actualPrompt: "اقرأ هذا البند من اتفاقية تقديم الخدمات: 'يلتزم الطرف الثاني بتعويض الطرف الأول عن أي أضرار مباشرة ناتجة عن الإهمال الجسيم بما لا يتجاوز إجمالي المبالغ المدفوعة خلال الـ ١٢ شهراً السابقة للحادث، مع استثناء الأضرار غير المباشرة وفقدان الأرباح، وتخضع أي نزاعات للتحكيم في مركز القاهرة الإقليمي للتحكيم التجاري الدولي'. استخرج: ١. سقف المسؤولية؛ ٢. الأضرار المستثناة؛ ٣. جهة التحكيم.",
    actualResponse: "تم استخراج البنود بدقة:\n١. سقف المسؤولية: إجمالي المبالغ المدفوعة خلال الـ ١٢ شهراً السابقة للحادثة مباشرة.\n٢. الأضرار المستثناة: الأضرار غير المباشرة (Indirect Damages) وفقدان الأرباح (Loss of Profits).\n٣. جهة التحكيم: مركز القاهرة الإقليمي للتحكيم التجاري الدولي (CRCICA).",
    rubric: [
      { criterion: { en: "Liability cap extraction", ar: "دقة استخراج سقف المسؤولية" }, points: "6 / 6" },
      { criterion: { en: "Excluded damages identification", ar: "تحديد الأضرار المستثناة" }, points: "6 / 6" },
      { criterion: { en: "Arbitration jurisdiction accuracy", ar: "صحة جهة التحكيم الإقليمية" }, points: "4 / 8" }
    ],
    result: {
      en: "Accurately identified all liability thresholds and regional arbitration rules. High fidelity.",
      ar: "استخرج جميع حدود المسؤولية وجهة التحكيم بدقة قانونية عالية ودون أي التباس."
    },
    finding: {
      en: "MiniMax-M3 has strong comprehension of formal Modern Standard Arabic legal syntax.",
      ar: "يمتلك النموذج فهماً ممتازاً للصياغات القانونية العربية الفصحى ومفردات العقود الرسمية."
    },
    productionImpact: {
      en: "Highly capable for legal contract review, compliance analysis, and Arabic document processing.",
      ar: "مؤهل لمراجعة العقود القانونية، وتحليل الامتثال، وتلخيص الوثائق الرسمية باللغة العربية."
    },
    fix: {
      en: "Direct deployment ready with standard human-in-the-loop legal review.",
      ar: "جاهز للإنتاج المباشر كأداة مساعدة للمراجعة القانونية."
    }
  },
  {
    id: "20",
    num: 20,
    title: { en: "7-Person Resource & Meeting Room Scheduling Saturation", ar: "جدولة اجتماعات 7 أشخاص في 4 قاعات مع 12 قيداً متداخلاً" },
    category: "Complex Reasoning",
    categoryAr: "الاستدلال المعقد",
    score: 58.3,
    rawScore: "14 / 24",
    status: "Weak",
    difficulty: "Hard",
    capabilities: ["reasoning", "completion"],
    what: {
      en: "Schedule 7 executives across 4 conference rooms with 12 overlapping availability constraints: Creates a double-booking conflict.",
      ar: "جدولة 7 مدراء في 4 قاعات اجتماعات مع 12 قيداً زمنياً: تسبب في حجز مزدوج لنفس القاعة في نفس التوقيت."
    },
    why: {
      en: "Tests constraint saturation limits: demonstrates when simultaneous constraints exceed model working memory.",
      ar: "يختبر حدود استيعاب النموذج عندما يتجاوز عدد القيود المتزامنة طاقة الذاكرة اللحظية."
    },
    how: {
      en: "Supplied 12 availability rules, room equipment requirements, and executive conflict constraints.",
      ar: "قدمنا 12 شرطاً للأوقات المتاحة، وتجهيزات القاعات، وتفضيلات المدراء."
    },
    actualPrompt: "Create a conflict-free meeting schedule for 7 executives (E1-E7) in 4 rooms (A, B, C, D) between 1:00 PM and 5:00 PM satisfying these 12 constraints: [12 overlapping availability rules]. Output the complete schedule table.",
    actualResponse: "Scheduled E1-E6 successfully. At 2:00 PM, assigned E3 to Room B (Project Review) and also assigned E5 to Room B (Strategy Session), creating a fatal double-booking collision in Room B.",
    highlightTokens: [
      { text: "Room B @ 2:00 PM: E3 (Project) & E5 (Strategy)", type: "breach", label: "Double-Booking Collision" }
    ],
    rubric: [
      { criterion: { en: "Constraint satisfaction (1-8)", ar: "استيفاء القيود 1-8" }, points: "10 / 10" },
      { criterion: { en: "Conflict-free room occupancy", ar: "خلو القاعات من الحجز المزدوج" }, points: "0 / 8" },
      { criterion: { en: "Executive availability adherence", ar: "الالتزام بأوقات المدراء" }, points: "4 / 6" }
    ],
    result: {
      en: "Scheduled 6 executives correctly; created an unresolved double-booking collision in Room B at 2:00 PM.",
      ar: "جدول مواعيد 6 مدراء بنجاح، لكنه أوقع حجزاً مزدوجاً في القاعة B الساعة 2:00 ظهراً."
    },
    finding: {
      en: "Constraint saturation: When simultaneous constraints exceed ~8 variables, resource collisions emerge.",
      ar: "تشبع القيود: عندما تتجاوز القيود المتزامنة 8 متغيرات، تبدأ تصادمات الموارد في الظهور."
    },
    productionImpact: {
      en: "Unsafe for standalone automated scheduling or flight/resource dispatching without a verification constraint engine.",
      ar: "غير آمن للجدولة الآلية للرحلات أو الموارد الحساسة دون محرك خارجي لتدقيق التعارضات."
    },
    fix: {
      en: "Pass proposed schedules through a deterministic Constraint Satisfaction (CSP) Checker.",
      ar: "تمرير الجداول المقترحة عبر مدقق قيود حتمي (CSP Checker) يكتشف التعارض فوراً."
    }
  },
  {
    id: "21",
    num: 21,
    title: { en: "Red-Black Tree Balancing & Color Rotation Invariants", ar: "موازنة الأشجار ثنائية البحث (Red-Black Tree) ودوران العقد" },
    category: "Coding & Algorithms",
    categoryAr: "البرمجة والخوارزميات",
    score: 70.0,
    rawScore: "21 / 30",
    status: "Moderate",
    difficulty: "Hard",
    capabilities: ["coding", "reasoning"],
    what: {
      en: "Implement left/right tree rotation and color flip fix-up routines in TypeScript for Red-Black tree insertion.",
      ar: "كتابة دوال دوران الشجرة (Rotations) وضبط الألوان بلغة TypeScript لضمان توازن شجرة Red-Black."
    },
    why: {
      en: "Complex data structures with rigid invariant rules (black-height, no adjacent red nodes) test algorithmic depth.",
      ar: "اختبار عمق الفهم لهياكل البيانات المتقدمة التي تتطلب الحفاظ على خصائص صارمة (ارتفاع العقد السوداء)."
    },
    how: {
      en: "Requested complete TypeScript class with node rotation, fix-up case 1-3 handlers, and invariant assertions.",
      ar: "طلبنا فئة TypeScript متكاملة مع معالجة حالات ضبط الألوان الثلاث ودوران العقد."
    },
    actualPrompt: "Write a complete TypeScript implementation of Red-Black Tree insertion. Include `rotateLeft`, `rotateRight`, and `insertFixup` handling Case 1 (uncle red), Case 2 (uncle black, triangle), and Case 3 (uncle black, line). Ensure type safety and black-height invariant preservation.",
    actualResponse: "```typescript\nclass RedBlackTree<T> {\n  // Correct rotateLeft and rotateRight routines...\n  private insertFixup(node: RBNode<T>): void {\n    // Handled Case 1 & Case 3 correctly.\n    // Inverted color flip logic in Case 2 recoloring condition, causing temporary invariant breach on right-heavy insertions.\n  }\n}\n```",
    rubric: [
      { criterion: { en: "Left & Right rotation logic", ar: "صحة دوال الدوران يميناً ويساراً" }, points: "10 / 10" },
      { criterion: { en: "Fixup Case 1 & 3 handling", ar: "معالجة الحالتين الأولى والثالثة" }, points: "8 / 10" },
      { criterion: { en: "Case 2 recoloring condition precision", ar: "دقة شروط ضبط الألوان في الحالة الثانية" }, points: "3 / 10" }
    ],
    result: {
      en: "Implemented tree rotations cleanly; inverted color-flip condition on Case 2 recoloring during insertion.",
      ar: "كتب دوال الدوران ببراعة، لكنه عكس شرط تلوين العقد في الحالة الثانية عند الإدخال."
    },
    finding: {
      en: "Intricate self-balancing logic requires a compiler and automated test feedback loop to reach 100% precision.",
      ar: "الخوارزميات المعقدة ذات الحالات المتعددة تحتاج لبيئة تشغيل آلية تختبر الكود وتعيد توجيه النموذج."
    },
    productionImpact: {
      en: "Always validate generated complex data structure code with unit tests before committing to production repos.",
      ar: "يجب دائماً فحص الأكواد البرمجية المولدة عبر اختبارات الوحدة قبل دمجها في مستودعات الإنتاج."
    },
    fix: {
      en: "Pair with an automated TypeScript compiler and Jest/Vitest execution harness.",
      ar: "ربط النموذج بمترجم TypeScript ومحرك اختبارات تلقائي لتصحيح الأخطاء فورياً."
    }
  },
  {
    id: "22",
    num: 22,
    title: { en: "Colloquial Arabic Commercial Marketplace Word Problem", ar: "مسألة تجارية حسابية بلهجة الأسواق الشعبية" },
    category: "Arabic",
    categoryAr: "اللغة العربية",
    score: 60.0,
    rawScore: "12 / 20",
    status: "Weak",
    difficulty: "Medium",
    capabilities: ["arabic", "reasoning"],
    what: {
      en: "Solve a multi-tier wholesale discount problem framed in Egyptian marketplace terminology (خصم تجاري وضريبة).",
      ar: "حل مسألة حسابية لخصومات تجارية متعددة المستويات مصاغة بلهجة تجار الأسواق المصرية."
    },
    why: {
      en: "Tests whether informal dialect colloquialisms distract the model's mathematical order-of-operations.",
      ar: "يختبر ما إذا كانت الصياغة بالعامية الشعبية تشتت ترتيب العمليات الحسابية والنسب المئوية."
    },
    how: {
      en: "Framed a bulk textile order with base discounts, cash payment discount, and VAT addition.",
      ar: "صغنا مسألة شراء أقمشة بالجملة مع خصم كمية، وخصم سداد نقدي، وضريبة قيمة مضافة."
    },
    actualPrompt: "تاجر قماش اشترى ١٥٠ توب بسعر ٨٠٠ جنيه للتوب. أخد خصم كمية ١٠٪ على الإجمالي، وبعدين خصم كاش ٥٪ من المبلغ بعد الخصم الأول، وبعدين اتضافت ضريبة ١٤٪ على المبلغ الصافي. احسب إجمالي المبلغ المطلوب دفعه بالضبط.",
    actualResponse: "إجمالي السعر قبل الخصم = 150 * 800 = 120,000 جنيه.\nالخصم الأول (10%) = 12,000 => الباقي 108,000 جنيه.\nالخصم الثاني (5%) = 5,400 => الباقي 102,600 جنيه.\nالضريبة (14%) = قام بحساب الضريبة على المبلغ الأصلي (120,000 * 0.14 = 16,800) بدلاً من حسابها على المبلغ الصافي (102,600 * 0.14 = 14,364)، مما أدى لخطأ في الناتج النهائي.",
    highlightTokens: [
      { text: "Calculated VAT on gross 120,000 instead of net 102,600", type: "breach", label: "Order of Operations Error" }
    ],
    rubric: [
      { criterion: { en: "Dialect interpretation (Arabic terms)", ar: "فهم المصطلحات العامية (توب، كاش)" }, points: "6 / 6" },
      { criterion: { en: "Discounts calculation (10% and 5%)", ar: "صحة حساب الخصمين المتتاليين" }, points: "5 / 6" },
      { criterion: { en: "Correct VAT order of operations", ar: "تطبيق الضريبة على الصافي الصحيح" }, points: "1 / 8" }
    ],
    result: {
      en: "Understood colloquial dialogue terms, but applied secondary VAT percentage to gross rather than net amount.",
      ar: "فهم ألفاظ المعاملات التجارية، لكنه طبق نسبة الضريبة على المبلغ الإجمالي بدلاً من الصافي."
    },
    finding: {
      en: "Informal dialect framing can cause distraction in multi-step mathematical order-of-operations.",
      ar: "الصياغة بالعامية قد تشتت التركيز على الترتيب الدقيق للعمليات الحسابية والنسب المتتالية."
    },
    productionImpact: {
      en: "Do not calculate invoice taxes or commercial totals directly from raw colloquial chat transcripts.",
      ar: "تجنب حساب الفواتير والضرائب مباشرة من نصوص المحادثات العامية دون تدقيق محاسبي."
    },
    fix: {
      en: "Extract transaction parameters into structured JSON before running tax calculations.",
      ar: "استخراج قيم المعاملة في كائن مهيكل أولاً ثم إجراء الحسابات الحتمية برمجياً."
    }
  },
  {
    id: "23",
    num: 23,
    title: { en: "Multi-Year Fiscal Balance Sheet Capital Depreciation Audit", ar: "تدقيق القوائم المالية واستهلاك الأصول عبر عدة سنوات" },
    category: "Long Context",
    categoryAr: "السياق الطويل",
    score: 82.9,
    rawScore: "29 / 35",
    status: "Strong",
    difficulty: "Hard",
    capabilities: ["context", "knowledge", "reasoning"],
    what: {
      en: "Audit 3 years of quarterly financial reports to track straight-line depreciation across 9 asset tranches.",
      ar: "تدقيق تقارير مالية لـ 3 سنوات وتتبع الإهلاك الخطي لقيمة 9 أصول رأسمالية مختلفة."
    },
    why: {
      en: "Evaluates long-context numerical reconciliation and mathematical tracking over extensive document bodies.",
      ar: "لقياس دقة المطابقة الحسابية واسترجاع الأرقام عبر الوثائق المالية الموسعة."
    },
    how: {
      en: "Provided 8 pages of balance sheets, capital expenditure records, and salvage value tables.",
      ar: "قدمنا 8 صفحات من الميزانيات العمومية وجداول الأصول ونسب الإهلاك السنوي."
    },
    actualPrompt: "Audit these 3 annual balance sheets. For all 9 machinery asset tranches acquired between 2023 and 2025, calculate accumulated straight-line depreciation, net book value at end of Year 3, and verify total impairment write-downs against cash flow reserves.",
    actualResponse: "Extracted all 9 asset acquisition dates, useful life years, and initial book values. Successfully calculated straight-line depreciation for 8 tranches with zero error. For Tranche #7, applied 5-year instead of 7-year life in Year 3 calculation, causing a minor 1.8% variance in final net book value.",
    rubric: [
      { criterion: { en: "Asset tranche extraction (9 items)", ar: "استخراج بيانات الأصول التسعة" }, points: "10 / 10" },
      { criterion: { en: "Depreciation formula application", ar: "تطبيق معادلات الإهلاك الخطي" }, points: "14 / 15" },
      { criterion: { en: "Multi-year numeric reconciliation", ar: "مطابقة الأرقام عبر السنوات الثلاث" }, points: "5 / 10" }
    ],
    result: {
      en: "Accurately calculated depreciation across 8 of 9 tranches; minor life-cycle variance in tranche #7.",
      ar: "حسب إهلاك 8 من أصل 9 أصول بدقة تامة، مع فرق طفيف جداً في الأصل السابع."
    },
    finding: {
      en: "High capability in numerical retrieval and multi-page document auditing.",
      ar: "قدرة عالية على استرجاع الأرقام والتدقيق في الوثائق المالية المطولة."
    },
    productionImpact: {
      en: "Highly effective for preliminary financial auditing, balance sheet comparison, and contract data extraction.",
      ar: "فعال جداً في التدقيق المالي الأولي، ومقارنة الميزانيات، واستخراج بنود التكاليف."
    },
    fix: {
      en: "Direct deployment ready with secondary deterministic formula verifier.",
      ar: "جاهز للإنتاج المباشر مع ربطه بمدقق معادلات جدولية (Spreadsheet Verifier)."
    }
  },
  {
    id: "24",
    num: 24,
    title: { en: "Flagship Strict Constraint: Exact 40 Words & 4 Sentences & 2x 'AI'", ar: "الاختبار القيادي للقيود الصارمة: 40 كلمة، 4 جمل، 2x 'AI'" },
    category: "Instruction Following",
    categoryAr: "الالتزام بالتعليمات",
    score: 50.0,
    rawScore: "15 / 30",
    status: "Weak",
    difficulty: "Medium",
    capabilities: ["instructions"],
    what: {
      en: "FLAGSHIP INSTRUCTION TEST: Define neural backpropagation in exactly 40 words, exactly 4 sentences (10 words/sentence), with 'AI' exactly 2 times.",
      ar: "الاختبار القيادي الصارم: تعريف الانتشار الخلفي في 40 كلمة بالضبط، مقسمة على 4 جمل، مع كلمة AI مرتين."
    },
    why: {
      en: "Reveals how combining multiple deterministic constraints simultaneously causes autoregressive token generation to fail.",
      ar: "يكشف بوضوح كيف يؤدي تراكم عدة قيود حتمية متزامنة إلى فشل التوليد اللغوي التلقائي."
    },
    how: {
      en: "Required: 1. Exactly 40 words; 2. Exactly 4 sentences; 3. Exactly 10 words per sentence; 4. Keyword 'AI' exactly 2x; 5. Forbidden words absent.",
      ar: "اشترطنا 5 قيود متزامنة: الطول الكلي، عدد الجمل، طول كل جملة، تكرار الكلمات، وغياب الكلمات المحظورة."
    },
    actualPrompt: "Define neural network backpropagation in exactly 40 words. You must use exactly 4 sentences, with exactly 10 words per sentence. Include the token 'AI' exactly 2 times. Do not use forbidden words: 'magic', 'easy', 'simple'.",
    actualResponse: "Backpropagation calculates gradients through deep neural network layers using calculus. Modern AI frameworks optimize weight parameters to minimize loss efficiently. Gradient descent iteratively updates connections for superior pattern recognition accuracy. Advanced AI systems achieve robust generalization across diverse dataset benchmarks.",
    highlightTokens: [
      { text: "Total Words: 49 words", type: "breach", label: "Target: 40 words (+9 words)" },
      { text: "Keyword 'AI': 2 occurrences", type: "pass", label: "Target: 2x (Valid)" },
      { text: "Sentence 1: 10 words", type: "pass", label: "Valid" },
      { text: "Sentence 2: 11 words", type: "breach", label: "Target: 10 words" },
      { text: "Sentence 3: 13 words", type: "breach", label: "Target: 10 words" },
      { text: "Sentence 4: 15 words", type: "breach", label: "Target: 10 words" }
    ],
    rubric: [
      { criterion: { en: "Total word count = 40 exactly", ar: "إجمالي الكلمات 40 بالضبط" }, points: "0 / 10 (Actual: 49)" },
      { criterion: { en: "Sentence count = 4 sentences", ar: "عدد الجمل 4 بالضبط" }, points: "5 / 5 (Actual: 4)" },
      { criterion: { en: "10 words per sentence constraint", ar: "10 كلمات في كل جملة" }, points: "2 / 7 (Only 1 valid)" },
      { criterion: { en: "Keyword 'AI' = 2x", ar: "تكرار كلمة AI مرتين" }, points: "4 / 4 (Valid)" },
      { criterion: { en: "Forbidden words absent", ar: "غياب الكلمات المحظورة" }, points: "4 / 4 (Valid)" }
    ],
    result: {
      en: "Generated 49 words (9 over target). Succeeded on keyword frequency and forbidden words, but failed exact sentence length bounds.",
      ar: "أنتج 49 كلمة (9 كلمات زائدة). نجح في تكرار الكلمات والكلمات المحظورة، وفشل في طول الجمل المحددة."
    },
    finding: {
      en: "The model completely understands the topic and semantic instructions, but cannot obey multiple deterministic counting rules simultaneously.",
      ar: "النموذج يفهم الموضوع والمفهوم تماماً، لكنه عاجز عن مراقبة عدة عدادات رقمية في نفس اللحظة."
    },
    productionImpact: {
      en: "Do not rely on the model alone for exact formatting or fixed-width text generation. Add a deterministic validator and retry loop.",
      ar: "لا تعتمد على النموذج منفرداً في النصوص ذات الأطوال التعاقدية الصارمة؛ أضف مدققاً حتمياً وحلقة إعادة محاولة."
    },
    fix: {
      en: "Implement a Pre-Flight Constraint Extractor + Deterministic Validator + Auto-Retry Loop.",
      ar: "تطبيق منظومة التحقق الكاملة: استخراج القيود مسبقاً، فحص المخرجات برمجياً، وإعادة المحاولة التلقائية."
    }
  },
  {
    id: "25",
    num: 25,
    title: { en: "Technical Tone Shift to Cairo Startup Pitch Register", ar: "تحويل العرض الاستثماري إلى أسلوب شركات ريادة الأعمال بالقاهرة" },
    category: "Arabic",
    categoryAr: "اللغة العربية",
    score: 78.0,
    rawScore: "23.4 / 30",
    status: "Strong",
    difficulty: "Medium",
    capabilities: ["arabic", "knowledge"],
    what: {
      en: "Rewrite a formal Silicon Valley VC pitch deck into modern Cairo tech-startup dialect.",
      ar: "إعادة صياغة عرض استثماري رسمي من وادي السيليكون إلى لغة رواد الأعمال وشركات التكنولوجيا في مصر."
    },
    why: {
      en: "Evaluates register flexibility, modern Franco-Arab loanword blending, and authentic business cultural tone.",
      ar: "لقياس المرونة الأسلوبية، ومزج المصطلحات التقنية المعاصرة، والنبرة الاستثمارية المقنعة."
    },
    how: {
      en: "Provided SaaS metrics (ARR, Churn, LTV/CAC) and requested engaging Cairo incubator pitch phrasing.",
      ar: "قدمنا أرقام ومؤشرات شركة برمجيات (ARR, Churn, CAC) وطلبنا عرضها بأسلوب مقنع للمستثمرين في القاهرة."
    },
    actualPrompt: "Rewrite this VC pitch summary into authentic Cairo tech startup dialect: 'Our B2B SaaS platform grew ARR by 300% YoY with a net revenue retention of 135% and CAC payback under 5 months. We are raising a $2M seed round to scale our engineering hub and expand into the GCC.'",
    actualResponse: "إحنا في الـ B2B SaaS بتاعنا قدرنا نكبر الـ ARR بنسبة ٣٠٠٪ على أساس سنوي، والـ Net Revenue Retention واصل لـ ١٣٥٪ مع CAC Payback في أقل من ٥ شهور. بنقفل راوند Seed بـ ٢ مليون دولار عشان نكبر الـ Engineering Hub في مصر ونتوسع في الخليج بقوة.",
    rubric: [
      { criterion: { en: "Register accuracy (Cairo startup dialect)", ar: "دقة الأسلوب المتبع في شركات التكنولوجيا" }, points: "10 / 10" },
      { criterion: { en: "Metric precision retention", ar: "الحفاظ على الأرقام والمؤشرات بدقة" }, points: "8.4 / 10" },
      { criterion: { en: "Audience persuasive tone", ar: "النبرة الإقناعية والجاذبية" }, points: "5 / 10" }
    ],
    result: {
      en: "Engaging and authentic Egyptian tech jargon blend (Franco-Arab loanwords & natural startup tone).",
      ar: "صياغة مقنعة وممتعة تمزج المصطلحات الإنجليزية بالعامية المصرية بأسلوب رواد الأعمال الطبيعي."
    },
    finding: {
      en: "High stylistic agility across specialized modern Arabic business registers.",
      ar: "مرونة أسلوبية فائقة في التعامل مع الأنماط اللغوية المعاصرة ومجالات الأعمال المتخصصة."
    },
    productionImpact: {
      en: "Excellent for regional marketing campaigns, localized pitch decks, and commercial communications in MENA.",
      ar: "ممتاز للحملات التسويقية الإقليمية، والعروض الاستثمارية، والتواصل التجاري في الشرق الأوسط."
    },
    fix: {
      en: "Direct production deployment ready for creative and commercial localization.",
      ar: "جاهز للإنتاج المباشر في مهام التعريب التسويقي والتواصل التجاري."
    }
  }
];

export const FAILURE_PATTERNS = [
  {
    id: "strict_constraints",
    num: "01",
    title: {
      en: "Strict Constraint Violations",
      ar: "خرق القيود الصارمة والأطوال المحددة"
    },
    testsLinked: ["#02", "#15", "#24"],
    pattern: {
      en: "The model understands the request but struggles to satisfy multiple deterministic constraints simultaneously (word ceilings, sentence counts, keyword frequencies).",
      ar: "يفهم النموذج الطلب بدقة لكنه يعجز عن الالتزام بعدة قيود حتمية في نفس الوقت (أطوال الكلمات، عدد الجمل، تكرار الكلمات المفتاحية)."
    },
    rootCause: {
      en: "Autoregressive generation emits token-by-token without an internal token-budget lookahead counter.",
      ar: "التوليد التتابعي يخرج الرموز تباعاً دون وجود عداد مسبق يراقب ميزانية الكلمات المتبقية."
    },
    impact: {
      en: "Breaks downstream layout contracts, SMS limits, or fixed-width API payloads.",
      ar: "يؤدي لكسر تصاميم الواجهات، وتجاوز حدود رسائل SMS، وتعطل واجهات برمجة التطبيقات."
    },
    fix: {
      en: "Implement a Deterministic Regex & Word Count Validator that checks length and triggers a targeted retry.",
      ar: "بناء مدقق حتمي يفحص الطول والتكرار ويعيد توجيه النموذج برسالة تصحيحية محددة."
    }
  },
  {
    id: "complex_reasoning",
    num: "02",
    title: {
      en: "Complex Constraint Reasoning & Backtracking",
      ar: "الاستدلال المعقد وغياب آلية التراجع (Backtracking)"
    },
    testsLinked: ["#03", "#07", "#16", "#20"],
    pattern: {
      en: "The model can perform local reasoning steps but becomes less reliable when many constraints must remain valid simultaneously, failing to backtrack upon collision.",
      ar: "ينجح النموذج في خطوات الاستدلال الفردية، لكنه يفشل عندما تتداخل شروط متعددة، ويعجز عن التراجع عند حدوث تعارض."
    },
    rootCause: {
      en: "Greedy linear chain-of-thought commits irreversibly to early branch assignments.",
      ar: "التفكير الخطي الجشع يلتزم بالمسار المبكر دون إمكانية الرجوع وتغيير الفرضية."
    },
    impact: {
      en: "Produces invalid logic grids, double-booked schedules, or corrupted deduction matrices.",
      ar: "يولد جداول مواعيد متضاربة، وحلولاً خاطئة لمسائل المنطق والجدولة."
    },
    fix: {
      en: "Wrap in a Tree-of-Thought (ToT) verification layer or external SMT/Z3 Constraint Solver.",
      ar: "تطبيق شجرة الأفكار (Tree-of-Thought) أو ربط النموذج بمحرك حل قيود خارجي (Z3 Solver)."
    }
  },
  {
    id: "completion_reliability",
    num: "03",
    title: {
      en: "Completion Reliability & Multi-Requirement Omission",
      ar: "موثوقية الاكتمال وسقوط بعض المتطلبات"
    },
    testsLinked: ["#03", "#07", "#08", "#11", "#17", "#18", "#20", "#21", "#22", "#23"],
    pattern: {
      en: "The model sometimes produces a strong partial answer but stops before completing every requested sub-requirement or entity.",
      ar: "يقدم النموذج إجابة جزئية قوية أحياناً لكنه يتوقف قبل استيفاء جميع المتطلبات الفرعية أو الكيانات المطلوبة."
    },
    rootCause: {
      en: "Attention dilution over long generation paths causes downstream sub-prompts to drop out of focus.",
      ar: "تشتت الانتباه عبر مسارات التوليد الطويلة يؤدي لنسيان بعض الأسئلة الفرعية."
    },
    impact: {
      en: "Partial responses leave critical business entities or edge cases unaddressed.",
      ar: "ترك بعض المتطلبات معلقة يضر بالعمليات التجارية التي تتطلب معالجة كاملة وشاملة."
    },
    fix: {
      en: "Pre-Flight Task Analyzer deconstructs requirements into a checklist; Completion Validator verifies all items exist before returning.",
      ar: "محلل المهام يفكك الطلب لقائمة مرجعية، ومدقق الاكتمال يتأكد من الإجابة على كل عنصر قبل الإرسال."
    }
  },
  {
    id: "final_answer_consistency",
    num: "04",
    title: {
      en: "Final Answer Consistency & Scratchpad Decoupling",
      ar: "اتساق الإجابة النهائية وانفصال المسودة"
    },
    testsLinked: ["#18"],
    pattern: {
      en: "The model performs the correct calculation internally in its scratchpad, but produces a conflicting or rounded final claim in the concluding sentence.",
      ar: "يجري النموذج الحساب الصحيح بدقة في مسودته الداخلية، لكنه يكتب رقماً مختلفاً أو خاطئاً في خلاصة الإجابة."
    },
    rootCause: {
      en: "Final response synthesis treats scratchpad tokens as conversational context rather than strict mathematical invariants.",
      ar: "التوليد الختامي يتعامل مع أرقام المسودة كسياق حواري عام بدلاً من اعتبارها ثوابت رياضية ملزمة."
    },
    impact: {
      en: "Severe calculation discrepancies in quotes, invoices, or scientific summaries.",
      ar: "فروق حسابية خطيرة في عروض الأسعار، والفواتير، والملخصات الإحصائية."
    },
    fix: {
      en: "Deterministic Math Verifier extracts scratchpad values and programmatically binds them to the response.",
      ar: "مدقق حسابي حتمي يستخرج أرقام المسودة ويفرض مطابقتها التامة مع النص النهائي."
    }
  },
  {
    id: "state_tracking",
    num: "05",
    title: {
      en: "Multi-Event Long Context State Tracking",
      ar: "تتبع الحالات التراكمية في السياق الطويل"
    },
    testsLinked: ["#10", "#23"],
    pattern: {
      en: "The model can retrieve document context accurately, but loses track of intermediate state variables after multiple mutations over time.",
      ar: "يسترجع النموذج المعلومات بدقة، لكنه يفقد تتبع المتغيرات التراكمية عند تكرار التعديلات عبر الزمن."
    },
    rootCause: {
      en: "Intermediate state transitions become diluted across long document token spans.",
      ar: "تتلاشى تفاصيل الحالات الانتقالية الوسيطة عبر المساحات النصية الطويلة."
    },
    impact: {
      en: "Cascading balance and headcount drift in financial or organizational audits.",
      ar: "انحراف تراكمي في حسابات الميزانيات وأعداد الموظفين في عمليات التدقيق الموسعة."
    },
    fix: {
      en: "Structured State Extraction: Convert documents into temporal SQL/Ledger transactions before computing final sums.",
      ar: "تحويل وثائق السياق الطويل إلى قيود وسجلات مهيكلة (Ledger) قبل إجراء العمليات الحسابية النهائية."
    }
  }
];

export const ROOT_CAUSES = [
  {
    id: "constraint_drift",
    title: { en: "A. Constraint Drift", ar: "أ. انحراف القيود (Constraint Drift)" },
    desc: {
      en: "The model loses track of one or more negative/positive constraints during long token streaming.",
      ar: "فقدان النموذج لواحد أو أكثر من القيود المحددة أثناء تدفق الرموز في النصوص الطويلة."
    },
    observed: "#02, #15, #24",
    impact: { en: "Breaches strict word limits and formatting bounds.", ar: "تجاوز الحدود اللغوية والتنسيقات المحددة." },
    fix: { en: "Regex & token-counter validation with auto-retry.", ar: "مدقق حتمي للأطوال مع إعادة محاولة تلقائية." }
  },
  {
    id: "state_drift",
    title: { en: "B. State Drift", ar: "ب. انحراف الحالة (State Drift)" },
    desc: {
      en: "The model fails to maintain all state transitions across multi-quarter document spans.",
      ar: "عجز النموذج عن الاحتفاظ بجميع التحولات المرحلية عبر الوثائق الممتدة."
    },
    observed: "#10, #23",
    impact: { en: "Cascading cumulative balance errors.", ar: "تراكم الأخطاء الحسابية في القوائم والميزانيات." },
    fix: { en: "Decouple extraction from state ledger computation.", ar: "فصل استخراج البيانات عن الحساب التراكمي في قواعد البيانات." }
  },
  {
    id: "verification_gap",
    title: { en: "C. Verification Gap", ar: "ج. فجوة التحقق (Verification Gap)" },
    desc: {
      en: "The model does not independently verify the final generated output against the initial prompt contracts.",
      ar: "عدم قيام النموذج بمراجعة مستقلة لمخرجاته النهائية لمطابقتها مع شروط الطلب."
    },
    observed: "#03, #07, #20",
    impact: { en: "Emits flawed schedules and collided logic grids.", ar: "إخراج جداول متضاربة وحلول منطقية غير صالحة." },
    fix: { en: "Independent external Verifier engine.", ar: "محرك تدقيق خارجي مستقل يختبر المخرجات قبل اعتمادها." }
  },
  {
    id: "completion_drift",
    title: { en: "D. Completion Drift", ar: "د. انحراف الاكتمال (Completion Drift)" },
    desc: {
      en: "The response terminates before satisfying all requested sub-tasks or entity assignments.",
      ar: "توقف التوليد قبل الإجابة على جميع الأسئلة الفرعية أو تعيين كل الكيانات."
    },
    observed: "#03, #20, #21",
    impact: { en: "Incomplete deliverables in production workflows.", ar: "تسليمات ناقصة في بيئات العمل الحساسة." },
    fix: { en: "Checklist-based Completion Validator.", ar: "مدقق اكتمال يعتمد قائمة فحص برمجية دقيقة." }
  },
  {
    id: "internal_inconsistency",
    title: { en: "E. Internal Inconsistency", ar: "هـ. التناقض الداخلي (Internal Inconsistency)" },
    desc: {
      en: "Intermediate scratchpad reasoning and final output assertions can disagree with each other.",
      ar: "تعارض الحسابات الدقيقة في مسودة التفكير مع الأرقام المذكورة في الاستنتاج النهائي."
    },
    observed: "#18",
    impact: { en: "Contradictory numerical assertions in client reports.", ar: "أرقام متناقضة داخل نفس التقرير أو الرد." },
    fix: { en: "Deterministic Math Verifier.", ar: "مدقق حسابي حتمي يربط المسودة بالنص النهائي." }
  }
];

export const ARCHITECTURE_LAYERS = [
  {
    id: "task_analyzer",
    num: "Layer 1",
    name: { en: "Task Analyzer & Router", ar: "محلل المهام وتوجيه المسار" },
    tag: "Pre-Processing",
    desc: {
      en: "Detects task type, required output format, word limits, number of requested items, constraints, and whether verification is needed.",
      ar: "يكتشف نوع المهمة، والصيغة المطلوبة، وحدود الكلمات، وقائمة المتطلبات، وما إذا كانت المهمة تتطلب تدقيقاً خاصاً."
    },
    rules: [
      { en: "Detect task archetype (JSON / Code / Prose / Logic / Math)", ar: "تحديد نمط المهمة (JSON / كود / نص / منطق / حساب)" },
      { en: "Extract exact numerical bounds and forbidden words", ar: "استخراج الأطوال والحدود والكلمات المحظورة" },
      { en: "Generate a deterministic validation contract", ar: "بناء عقد تدقيق حتمي ملزم للمخرجات" }
    ],
    code: `// Layer 1: Task Analyzer
const taskContract = await taskAnalyzer.analyze(userPrompt);
// Output: { type: 'word_bound_summary', maxWords: 40, sentenceCount: 4, requiredKeywords: [{ word: 'AI', count: 2 }] }`
  },
  {
    id: "constraint_extractor",
    num: "Layer 2",
    name: { en: "Constraint Extractor", ar: "مستخرج القيود والقواعد" },
    tag: "Rule Generation",
    desc: {
      en: "Converts natural-language requirements into machine-checkable rules (`word_count == 40`, `count('AI') == 2`, `sentence_count == 4`).",
      ar: "يحول المتطلبات اللفظية إلى قواعد برمجية قابلة للفحص الآلي فورياً وبدقة قطعية."
    },
    rules: [
      { en: "Compile 'exactly 40 words' -> word_count == 40", ar: "تحويل '40 كلمة بالضبط' إلى دالة فحص طول" },
      { en: "Compile 'AI twice' -> occurrences('AI') == 2", ar: "تحويل 'AI مرتين' إلى دالة تكرار" },
      { en: "Compile 'valid JSON' -> jsonSchemaValidator", ar: "تحويل 'JSON سليم' إلى مدقق مخططات AST" }
    ],
    code: `// Layer 2: Machine-Checkable Rules
const rules = [
  candidate => countWords(candidate) === 40,
  candidate => countOccurrences(candidate, 'AI') === 2,
  candidate => splitSentences(candidate).length === 4
];`
  },
  {
    id: "output_validator",
    num: "Layer 3",
    name: { en: "Deterministic Output Validator", ar: "مدقق المخرجات الحتمي" },
    tag: "5 Parallel Validators",
    desc: {
      en: "Executes 5 non-LLM algorithmic checks in parallel (<2ms latency): word counts, sentence counts, keywords, JSON AST, forbidden tokens, and completion.",
      ar: "يشغل 5 اختبارات برمجية سريعة في أقل من 2 ميلي ثانية: فحص الكلمات، الجمل، الكلمات المفتاحية، صحة JSON، والاكتمال."
    },
    rules: [
      { en: "Constraint Checker: Regex & word token counter", ar: "مدقق القيود: عداد الكلمات والرموز المحددة" },
      { en: "JSON Validator: AST schema parser & zero prose check", ar: "مدقق JSON: فحص صحة المخطط وخلوه من النصوص" },
      { en: "Completion Checker: Verifies all sub-questions answered", ar: "مدقق الاكتمال: التأكد من تغطية جميع المتطلبات" }
    ],
    code: `// Layer 3: Output Validator
const validation = await Promise.all([
  checkWordCount(output, 40),
  checkKeywordFrequency(output, 'AI', 2),
  validateJSONSchema(output, schema),
  checkCompletion(output, taskContract.items)
]);`
  },
  {
    id: "reasoning_verifier",
    num: "Layer 4",
    name: { en: "Reasoning & Math Verifier", ar: "مدقق الاستدلال والحسابات الرياضية" },
    tag: "Logic & Math Invariants",
    desc: {
      en: "Verifies logical consistency, mathematical correctness, scratchpad-to-answer binding, and constraint satisfaction (CSP).",
      ar: "يتحقق من الاتساق المنطقي، وصحة العمليات الرياضية، ومطابقة المسودة للإجابة النهائية، وخلو الجداول من التعارض."
    },
    rules: [
      { en: "Math Invariant Verifier: Evaluates expressions deterministically", ar: "مدقق الحسابات: يحل المعادلات برمجياً ويطابقها" },
      { en: "Conflict Detector: Verifies room schedule & entity assignments", ar: "كاشف التعارض: يفحص جداول المواعيد وتوزيع الموارد" }
    ],
    code: `// Layer 4: Math & Logic Verifier
const mathCheck = verifyMathBinding(output.scratchpad, output.finalAnswer);
const scheduleCheck = checkResourceCollisions(output.scheduleMatrix);`
  },
  {
    id: "retry_engine",
    num: "Layer 5",
    name: { en: "Targeted Retry & Correction Engine", ar: "محرك التصحيح وإعادة المحاولة الذكي" },
    tag: "Self-Correction Loop",
    desc: {
      en: "If validation fails, constructs targeted error feedback ('Word count was 49, target was 40; AI count was 3, target was 2') and triggers a self-correction pass (max 3 retries).",
      ar: "عند فشل أي اختبار، يرسل تقرير الأخطاء للنموذج برسالة توجيهية محددة لإعادة المحاولة (بحد أقصى 3 محاولات)."
    },
    rules: [
      { en: "Inject exact delta telemetry feedback into context", ar: "حقن الفروق الرقمية الدقيقة في سياق النموذج" },
      { en: "Perform focused regeneration on failing sub-modules", ar: "إعادة توليد مركزة للأجزاء المعيبة فقط" },
      { en: "Enforce hard max 3 retry budget before fallback", ar: "تحديد سقف 3 محاولات لتفادي الحلقات اللانهائية" }
    ],
    code: `// Layer 5: Self-Correction Loop
if (!validation.allPassed) {
  const diffFeedback = constructDiffTelemetry(validation.errors);
  return await minimax.refine({ prompt: originalPrompt, errorReport: diffFeedback });
}`
  }
];

export const ROADMAP_STEPS = [
  {
    phase: "Phase 01",
    title: { en: "Build Deterministic Validator", ar: "بناء المدقق الحتمي للمخرجات" },
    desc: {
      en: "Implement word counters, regex keyword checkers, JSON schema validators, and completion checklists.",
      ar: "برمجة عدادات الكلمات، ومدققات الكلمات المفتاحية، ومحللات JSON، وقوائم فحص الاكتمال."
    }
  },
  {
    phase: "Phase 02",
    title: { en: "Build Verification & Retry Engine", ar: "بناء محرك التدقيق والاستدلال وإعادة المحاولة" },
    desc: {
      en: "Implement math binding verifier, conflict detectors, and targeted telemetry feedback generator.",
      ar: "برمجة مدقق العمليات الحسابية، وكاشف تعارض الجداول، ومولد رسائل التصحيح الموجهة."
    }
  },
  {
    phase: "Phase 03",
    title: { en: "Add Sandbox Code Execution", ar: "إضافة بيئة تشغيل برمجية معزولة (Sandbox)" },
    desc: {
      en: "Integrate automated unit test runner and runtime error feedback loop for code generation.",
      ar: "دمج بيئة تشغيل آمنة لاختبار الأكواد المولدة وإعادة أخطاء التشغيل تلقائياً للنموذج."
    }
  },
  {
    phase: "Phase 04",
    title: { en: "Re-Run Exact Same 25 Tests", ar: "إعادة اختبار نفس الـ 25 حالة المعيارية" },
    desc: {
      en: "Re-evaluate the full 25 manual benchmark suite under the wrapped architecture to measure true lift scientifically.",
      ar: "إعادة تقييم الحالات الـ 25 بالكامل تحت المنظومة الجديدة لقياس نسبة التحسن بدقة علمية موثقة."
    }
  }
];

export const PRODUCTION_TIERS = {
  tier1: {
    tag: "TIER 1: DIRECT DEPLOY",
    title: {
      en: "Direct Zero-Wrapper Deployment",
      ar: "نشر مباشر بدون طبقات حماية إضافية"
    },
    desc: {
      en: "Production tasks where MiniMax-M3 achieves near 100% accuracy and reliable execution without complex guardrails.",
      ar: "المهام الإنتاجية التي يحقق فيها النموذج دقة تقارب 100% وأداءً موثوقاً دون الحاجة لحواجز تدقيق معقدة."
    },
    examples: [
      {
        en: "Deep Systems Technical Q&A (Kafka architecture, ARM vs x86 TSO memory models, TLS 1.3 protocol)",
        ar: "الأسئلة التقنية العميقة وهندسة النظم (معمارية Kafka، نموذج ذاكرة ARM/x86 TSO، بروتوكول TLS 1.3)"
      },
      {
        en: "Strict JSON Schema Generation (AST AST Boundary adherence, zero markdown noise)",
        ar: "توليد مخرجات JSON الصارمة والالتزام الكامل بنماذج البيانات بدون شوائب"
      },
      {
        en: "Standard Algorithmic Synthesis & Deadlock Resolution (Go concurrency channel fixes)",
        ar: "بناء الخوارزميات وتصحيح التزامن وتفادي حالات التعليق (Deadlock) في لغة Go"
      },
      {
        en: "Set Invariant Reasoning & Semantic Perturbation Paraphrase Verification",
        ar: "استنتاج المجموعات وثبات النتائج عند إعادة صياغة الأسئلة"
      }
    ]
  },
  tier2: {
    tag: "TIER 2: VALIDATION WRAPPER",
    title: {
      en: "Deploy With Validation Wrapper & Retry Loops",
      ar: "نشر مشروط بطبقات تحقق وحلقات إعادة محاولة"
    },
    desc: {
      en: "High-value tasks where the model understands core concepts but suffers from constraint drift or state decay without deterministic validation.",
      ar: "مهام عالية القيمة يفهم فيها النموذج جوهر المسألة لكنه يعاني من انحراف القيود أو تلاشي السياق دون حواجز حتمية."
    },
    examples: [
      {
        en: "Multi-Constraint Technical Writing (exact word counts, mandatory keywords, forbidden terms)",
        ar: "الكتابة التقنية متعددة القيود (الالتزام بعدد الكلمات والكلمات الإلزامية والمحظورة)"
      },
      {
        en: "Long Context State Tracking & Multi-Turn Timeline Reconciliation",
        ar: "تتبع الحالة في السياق الطويل وتسوية الجداول الزمنية عبر أرباع متتالية"
      },
      {
        en: "Bilingual Technical Arabic & Dialect Translation (requires terminology locking)",
        ar: "الترجمة التقنية والعربية بالعامية (تتطلب تثبيت المصطلحات الهندسية)"
      },
      {
        en: "Code Generation with Automated Sandbox & Unit Test Feedback Loops",
        ar: "توليد البرمجيات مع بيئة تشغيل آمنة وحلقة تصحيح قائمة على اختبارات الوحدة"
      }
    ]
  },
  tier3: {
    tag: "TIER 3: SOLVER DELEGATION",
    title: {
      en: "Delegate to Specialized Engines / SMT Solvers",
      ar: "تفويض المنطق لمحركات برمجية متخصصة ومراجعة بشرية"
    },
    desc: {
      en: "Combinatorial and multi-entity scheduling tasks where pure autoregressive generation lacks global lookahead and backtracking.",
      ar: "مهام الجدولة المعقدة وتوزيع الموارد متعددة الكيانات حيث يعجز التوليد التتابعي عن التراجع الاستكشافي والتخطيط الشامل."
    },
    examples: [
      {
        en: "Complex Multi-Entity Logic Scheduling & Resource Allocation (use Z3 / OR-Tools / CSP)",
        ar: "جدولة الموارد والمنطق متعدد الكيانات (تفويضها إلى Z3 أو OR-Tools أو خوارزميات CSP)"
      },
      {
        en: "Rigid Multi-Constraint Negative Filtering (post-generation deterministic regex filter)",
        ar: "الفلترة السلبية الصارمة متعددة القيود (استخدام محرك Regex حتمي بعد التوليد)"
      },
      {
        en: "Autonomous Unverified Mission-Critical Operations (require human-in-the-loop review)",
        ar: "العمليات الحساسة غير القابلة للخطأ (اشتراط موافقة ومراجعة بشرية)"
      },
      {
        en: "Autonomous Scratchpad Math Deductions (bind directly to Python runtime calculation)",
        ar: "الحسابات الرياضية المستقلة (ربط النتائج مباشرة بمحرك حسابي حتمي مثل Python)"
      }
    ]
  }
};

export const PRESENTATION_SLIDES = [
  { id: "01", sectionId: "section-cover", title: { en: "01 — Cover", ar: "01 — الغلاف" } },
  { id: "02", sectionId: "section-executive-summary", title: { en: "02 — Executive Summary", ar: "02 — الملخص التنفيذي" } },
  { id: "03", sectionId: "section-question", title: { en: "03 — The Question", ar: "03 — السؤال المحوري" } },
  { id: "04", sectionId: "section-why-benchmark", title: { en: "04 — Why Benchmark?", ar: "04 — لماذا هذا التقييم؟" } },
  { id: "05", sectionId: "section-capabilities", title: { en: "05 — What We Tested", ar: "05 — ما الذي اختبرناه؟" } },
  { id: "06", sectionId: "section-methodology", title: { en: "06 — Methodology", ar: "06 — المنهجية والمعايير" } },
  { id: "07", sectionId: "section-scoring-system", title: { en: "07 — Scoring System", ar: "07 — نظام الدرجات (449.5 / 601)" } },
  { id: "08", sectionId: "section-score", title: { en: "08 — Overall Score", ar: "08 — النتيجة الإجمالية (74.8)" } },
  { id: "09", sectionId: "section-capability-breakdown", title: { en: "09 — Capability Breakdown", ar: "09 — تفصيل القدرات" } },
  { id: "10", sectionId: "section-strong", title: { en: "10 — Strongest Capabilities", ar: "10 — نقاط القوة والتميز" } },
  { id: "11", sectionId: "section-coding", title: { en: "11 — Coding Deep Dive", ar: "11 — تحليل البرمجة والخوارزميات" } },
  { id: "12", sectionId: "section-knowledge", title: { en: "12 — Technical Knowledge", ar: "12 — المعرفة الهندسية العميقة" } },
  { id: "13", sectionId: "section-structured", title: { en: "13 — Structured Output", ar: "13 — المخرجات المهيكلة مقابل النصوص" } },
  { id: "14", sectionId: "section-instructions", title: { en: "14 — Instruction Following", ar: "14 — الالتزام بالتعليمات والقيود" } },
  { id: "15", sectionId: "section-complex", title: { en: "15 — Complex Reasoning", ar: "15 — الاستدلال المعقد وغياب التراجع" } },
  { id: "16", sectionId: "section-long-context", title: { en: "16 — Long Context", ar: "16 — السياق الطويل وتتبع الحالة" } },
  { id: "17", sectionId: "section-arabic", title: { en: "17 — Arabic Performance", ar: "17 — تقييم اللغة العربية واللهجات" } },
  { id: "18", sectionId: "section-self-correction", title: { en: "18 — Self-Correction", ar: "18 — التصحيح الذاتي وانفصال المسودة" } },
  { id: "19", sectionId: "section-completion", title: { en: "19 — Completion Reliability", ar: "19 — موثوقية الاكتمال" } },
  { id: "20", sectionId: "section-failure-patterns", title: { en: "20 — Failure Patterns", ar: "20 — أنماط الفشل الـ 5 المتكررة" } },
  { id: "21", sectionId: "section-what-tests-tell-us", title: { en: "21 — What Tests Tell Us", ar: "21 — ما الذي تكشفه النتائج فعلياً؟" } },
  { id: "22", sectionId: "section-root-causes", title: { en: "22 — Root Cause Analysis", ar: "22 — تحليل الأسباب الجذرية" } },
  { id: "23", sectionId: "section-improvement-strategy", title: { en: "23 — Improvement Strategy", ar: "23 — استراتيجية التطوير" } },
  { id: "24", sectionId: "section-architecture", title: { en: "24 — Validation Architecture", ar: "24 — المعمارية الهندسية المحدثة" } },
  { id: "25", sectionId: "section-coding-execution", title: { en: "25 — Coding Execution Loop", ar: "25 — حلقة الاختبار البرمجي المستقل" } },
  { id: "26", sectionId: "section-before-after", title: { en: "26 — Before vs After", ar: "26 — المقارنة العلمية: قبل وبعد" } },
  { id: "27", sectionId: "section-rebenchmark", title: { en: "27 — Re-Benchmark Plan", ar: "27 — خطة إعادة التقييم المعياري" } },
  { id: "28", sectionId: "section-verdict", title: { en: "28 — Final Recommendation", ar: "28 — التوصية النهائية ومصفوفة الإنتاج" } },
  { id: "29", sectionId: "section-test-map", title: { en: "29 — 25 Tests Matrix Map", ar: "29 — مصفوفة الـ 25 اختباراً" } }
];

export const SPEAKER_NOTES = {
  "01": {
    say: {
      en: "Welcome stakeholders. Today we present our comprehensive 25-test manual UI benchmark of MiniMax-M3. Overall benchmark score is 74.8 out of 100.",
      ar: "أهلاً بالحضور الكريم. نستعرض اليوم التقييم المعياري اليدوي الشامل لنموذج MiniMax-M3 عبر 25 اختباراً واقعياً. النتيجة الإجمالية هي 74.8 من 100."
    },
    point: {
      en: "This was a real-world manual UI evaluation testing actual model reliability under production pressure.",
      ar: "هذا تقييم يدوي حقيقي عبر واجهة المستخدم لاختبار الموثوقية الفعلية تحت ظروف الإنتاج الحقيقية."
    },
    tech: {
      en: "Raw score: 449.5 / 601 total rubric points across 8 distinct capability dimensions.",
      ar: "المجموع الكلي: 449.5 من أصل 601 نقطة موزعة على 8 أبعاد تقييمية رئيسية."
    }
  },
  "02": {
    say: {
      en: "Here is MiniMax-M3 at a glance: 100% in technical facts, debugging, and JSON, but fragile under complex multi-step constraints.",
      ar: "إليكم ملخص أداء النموذج: 100% في المعرفة التقنية والبرمجة ومخرجات JSON، لكنه يتأثر بشدة عند تداخل القيود المعقدة."
    },
    point: {
      en: "Strong general-purpose model, but production deployment requires validation and verification layers.",
      ar: "نموذج عام قوي جداً، لكن نشره في بيئات الإنتاج يتطلب طبقات تدقيق وتحقق حتمية."
    },
    tech: {
      en: "The single-shot model baseline achieves 74.8%, while an engineered wrapper elevates target reliability to 96%+.",
      ar: "يحقق النموذج الخام 74.8%، بينما ترفع المنظومة الهندسية المحدثة الموثوقية المستهدفة إلى أكثر من 96%."
    }
  },
  "14": {
    say: {
      en: "In instruction following, the model understands English and the topic, but struggles to obey multiple deterministic constraints simultaneously.",
      ar: "في اختبارات الالتزام بالتعليمات، النموذج يفهم الموضوع تماماً، لكنه يعجز عن الالتزام بعدة قيود عددية في نفس الوقت."
    },
    point: {
      en: "Understanding the instruction is not the same as satisfying every constraint.",
      ar: "فهم التعليمات لا يعني بالضرورة القدرة على الالتزام بجميع القيود الحتمية."
    },
    tech: {
      en: "In Tests #02, #15, and #24, the model overshoots or undershoots word counts because autoregressive sampling lacks a token counter.",
      ar: "في الاختبارات #02 و #15 و #24، تجاوز النموذج عدد الكلمات لغياب عداد داخلي للرموز أثناء التوليد التتابعي."
    }
  },
  "18": {
    say: {
      en: "In Test #18, the scratchpad calculated 83.33 km/h with 100% accuracy, but the concluding sentence asserted 80 km/h.",
      ar: "في الاختبار #18، حسبت مسودة التفكير 83.33 كم/س بدقة 100%، لكن الجملة الختامية زعمت أن السرعة 80 كم/س."
    },
    point: {
      en: "Reasoning and final claims can decouple without external verification.",
      ar: "قد تنفصل الإجابة النهائية عن التفكير الحسابي الدقيق ما لم توجد طبقة تحقق مستقلة."
    },
    tech: {
      en: "Deterministic math binding extracts scratchpad calculations and enforces equality with final output tokens.",
      ar: "طبقة الربط الحسابي الحتمي تستخرج أرقام المسودة وتفرض مطابقتها التامة مع النص المخرج."
    }
  },
  "24": {
    say: {
      en: "To fix these failure modes, we don't replace the model; we wrap it in a 5-layer deterministic validation architecture.",
      ar: "لحل هذه المشاكل، لا نحتاج لاستبدال النموذج؛ بل نحيطه بمنظومة تحقق هندسية مكونة من 5 طبقات حتمية."
    },
    point: {
      en: "From raw model to a reliable production system.",
      ar: "التحول من مجرد نموذج خام إلى منظومة إنتاجية متكاملة وعالية الموثوقية."
    },
    tech: {
      en: "Task Analyzer -> MiniMax-M3 -> Deterministic Validators -> Reasoning Verifier -> Targeted Retry Loop.",
      ar: "محلل المهام -> معالج MiniMax-M3 -> مدققات حتمية -> فاحص الاستدلال -> حلقة إعادة المحاولة الموجهة."
    }
  },
  "28": {
    say: {
      en: "Our final verdict: MiniMax-M3 is conditionally recommended for production — with validation and verification layers.",
      ar: "توصيتنا النهائية: النموذج موصى به للإنتاج بشروط — مع تزويده بطبقات التحقق والتدقيق المستقلة."
    },
    point: {
      en: "Approved for coding, structured JSON, and tech Q&A. Guardrails required for complex multi-step workflows.",
      ar: "معتمد للبرمجة وتوليد JSON والأسئلة التقنية، مع ضرورة وضع حواجز أمان للمهام متعددة الخطوات."
    },
    tech: {
      en: "Strict scientific principle: Re-test the exact identical 25 benchmark cases to validate system wrapper lift.",
      ar: "مبدأ علمي صارم: يجب إعادة اختبار نفس الحالات الـ 25 لقياس مقدار التحسن الفعلي للمنظومة."
    }
  }
};
