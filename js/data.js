/* ============================================================
   PORTFOLIO DATA — Tanmaya Verma (S&AI Rubric Complete)
   ============================================================ */

const PORTFOLIO_DATA = {
  profile: {
    name: "Tanmaya Verma",
    handle: "TANMAYA.DEV",
    role: "1st Year CSE Student & Aspiring AI/ML Engineer",
    university: "Newton School of Technology, Ajeenkya DY Patil University",
    shortUni: "Newton School of Technology, ADYPU",
    email: "e26b07f0886@adypu.edu.in",
    github: "https://github.com/TanmayaVerma08",
    linkedin: "https://www.linkedin.com/in/tanmaya-verma-55a87842a",
    location: "India · Open to Remote & On-Site Internships",
    status: "Open to Internships & Innovative Projects",
    bio: [
      "I'm <strong>Tanmaya Verma</strong>, a first-year B.Tech Computer Science &amp; Engineering student at <strong>Newton School of Technology, Ajeenkya DY Patil University</strong> (Expected Graduation: May 2030).",
      "My technical focus spans <strong>systems programming in C</strong>, <strong>Python tooling and internals</strong> (including rebuilding Git from scratch in <code>minigit</code>), and <strong>interactive web engineering</strong> with HTML, CSS, and JavaScript.",
      "Through the S&amp;AI open-source track on <strong>S-AI-Projects/c</strong>, I have contributed 10 pull requests covering reference code refactoring, algorithmic complexity analysis, mutant testing, and isolated test runners. I am actively seeking <strong>Software Engineering and AI/ML internships</strong> where I can ship reliable code and grow alongside experienced teams."
    ]
  },

  heroStats: [
    { value: "10 PRs", label: "S-AI-Projects/c Contributions" },
    { value: "1st Yr", label: "B.Tech CSE (Class of 2030)" },
    { value: "3+", label: "Shipped GitHub Projects" },
    { value: "Open", label: "For SWE & AI/ML Internships" }
  ],

  traits: [
    {
      title: "First-Principles Thinker",
      desc: "Rebuilt Git's SHA-1 object store and staging index from scratch in Python."
    },
    {
      title: "Systems & C Rigor",
      desc: "Analyzed O(1) branchless state machines, pointer layouts, and buffer invariants."
    },
    {
      title: "Test & CI Verification",
      desc: "Built isolated test runners and mutant checks to validate C reference suites."
    },
    {
      title: "Version-Controlled Workflow",
      desc: "10+ structured pull requests on GitHub with clear diffs and technical rationale."
    },
    {
      title: "Internship Ready",
      desc: "Eager to ship production features, absorb code reviews, and add team velocity."
    }
  ],

  skillCategories: [
    {
      id: "all",
      label: "All Skills",
      skills: []
    },
    {
      id: "languages",
      label: "Programming Languages",
      skills: [
        {
          name: "Python",
          level: "proficient",
          levelLabel: "Proficient",
          percent: 84,
          desc: "Built minigit from scratch (SHA-1 object store, trees, commits) and automated S&AI verification scripts.",
          proofs: [
            { label: "minigit-Tanmaya", url: "https://github.com/TanmayaVerma08/minigit-Tanmaya" },
            { label: "PR #101 (r48-t019.py)", url: "https://github.com/S-AI-Projects/c/pull/101" }
          ]
        },
        {
          name: "C Programming",
          level: "intermediate",
          levelLabel: "Applied in PRs",
          percent: 76,
          desc: "Refactored reference implementations, documented static string lifetimes, pointer layouts, and O(1) cyclic logic.",
          proofs: [
            { label: "PR #96 (say/example.c)", url: "https://github.com/S-AI-Projects/c/pull/96" },
            { label: "PR #97 (robot-simulator)", url: "https://github.com/S-AI-Projects/c/pull/97" }
          ]
        },
        {
          name: "JavaScript (ES6+)",
          level: "intermediate",
          levelLabel: "Applied in Projects",
          percent: 74,
          desc: "DOM architecture, Three.js WebGL scenes, interactive terminal, and data-driven single-page apps.",
          proofs: [
            { label: "perplexity-explorer", url: "https://github.com/TanmayaVerma08/perplexity-explorer" },
            { label: "Portfolio Source", url: "https://github.com/TanmayaVerma08/portfolio" }
          ]
        }
      ]
    },
    {
      id: "web",
      label: "Web & Version Control",
      skills: [
        {
          name: "HTML5 & CSS3",
          level: "proficient",
          levelLabel: "Proficient",
          percent: 82,
          desc: "Responsive Grid/Flexbox layouts, glassmorphism UI, and accessible single-page web interfaces.",
          proofs: [
            { label: "perplexity-explorer", url: "https://github.com/TanmayaVerma08/perplexity-explorer" },
            { label: "Portfolio UI", url: "https://tanmaya-verma-portfolio.vercel.app" }
          ]
        },
        {
          name: "Git & GitHub",
          level: "proficient",
          levelLabel: "Proficient",
          percent: 85,
          desc: "Deep understanding of Git internals (rebuilt in minigit) plus 11+ open-source PRs across GitHub.",
          proofs: [
            { label: "minigit-Tanmaya", url: "https://github.com/TanmayaVerma08/minigit-Tanmaya" },
            { label: "S-AI-Projects/c PRs", url: "https://github.com/S-AI-Projects/c/pulls?q=is%3Apr+author%3ATanmayaVerma08" }
          ]
        }
      ]
    },
    {
      id: "verification",
      label: "Testing & Tooling",
      skills: [
        {
          name: "Test Automation & Mutant Testing",
          level: "intermediate",
          levelLabel: "Applied in PRs",
          percent: 78,
          desc: "Built isolated scratch test runners, configlet sync verification, and mutant sensitivity checks.",
          proofs: [
            { label: "PR #95 (rna mutant)", url: "https://github.com/S-AI-Projects/c/pull/95" },
            { label: "PR #101 (test runner)", url: "https://github.com/S-AI-Projects/c/pull/101" }
          ]
        }
      ]
    }
  ],

  saiContributions: [
    {
      taskId: "R48-T011",
      prNumber: "#93",
      exercise: "exercises/practice/prime-factors",
      title: "Explain canonical-case decisions for prime-factors",
      changes: "Reviewed 12 canonical case entries in .meta/tests.toml (0 exclusions) and added verification script work/R48-T011/check.py.",
      rationale: "Documents why specific canonical UUIDs (no factors, prime inputs) map directly to the C reference implementation without exclusions.",
      url: "https://github.com/S-AI-Projects/c/pull/93"
    },
    {
      taskId: "R48-T012",
      prNumber: "#94",
      exercise: "exercises/practice/square-root",
      title: "Make the square-root test-generation path reproducible",
      changes: "Added docs/maintenance/square-root.md and tools/course_checks/r48-t012.py to trace canonical specs to .meta/tests.toml.",
      rationale: "Ensures maintainers can deterministically regenerate tests with configlet sync and verify reference execution.",
      url: "https://github.com/S-AI-Projects/c/pull/94"
    },
    {
      taskId: "R48-T013",
      prNumber: "#95",
      exercise: "exercises/practice/rna-transcription",
      title: "Find a test that distinguishes a wrong rna-transcription implementation",
      changes: "Created a deliberate mutant (Adenine mapped to Thymine instead of Uracil) and updated .docs/hints.md + docs/maintenance/rna-transcription.md.",
      rationale: "Proves test suite sensitivity by confirming test_rna_complement_of_adenine_is_uracil catches subtle transcription bugs.",
      url: "https://github.com/S-AI-Projects/c/pull/95"
    },
    {
      taskId: "R48-T014",
      prNumber: "#96",
      exercise: "exercises/practice/say",
      title: "Clarify advance_pos in the say reference",
      changes: "Refactored helper function advance_pos in exercises/practice/say/.meta/example.c with clearer parameter names and buffer invariant comments.",
      rationale: "Improves readability for learners and maintainers while preserving the exact behavior and public C interface contract.",
      url: "https://github.com/S-AI-Projects/c/pull/96"
    },
    {
      taskId: "R48-T015",
      prNumber: "#97",
      exercise: "exercises/practice/robot-simulator",
      title: "Measure the scaling of the robot-simulator reference",
      changes: "Documented O(1) branchless time and space bounds for robot_turn_right in .meta/example.c and docs/maintenance/robot-simulator.md.",
      rationale: "Demonstrates and measures constant-time cyclic 4-direction scaling across arbitrary command sequence lengths.",
      url: "https://github.com/S-AI-Projects/c/pull/97"
    },
    {
      taskId: "R48-T016",
      prNumber: "#98",
      exercise: "exercises/practice/raindrops",
      title: "Explain two approaches to raindrops in C",
      changes: "Added exercises/practice/raindrops/.docs/hints.md comparing independent if-chain + strcat against a loop-driven lookup table.",
      rationale: "Equips learners with a concrete trade-off table and worked example (input 105) for choosing idiomatic C patterns.",
      url: "https://github.com/S-AI-Projects/c/pull/98"
    },
    {
      taskId: "R48-T017",
      prNumber: "#99",
      exercise: "exercises/practice/spiral-matrix",
      title: "Add C-specific guidance for spiral-matrix",
      changes: "Authored exercises/practice/spiral-matrix/.docs/hints.md covering pointer-to-pointer vs flat-array layout and direction-vector rotation.",
      rationale: "Helps learners avoid off-by-one turn bugs and handle size == 0 safely with calloc zeroing.",
      url: "https://github.com/S-AI-Projects/c/pull/99"
    },
    {
      taskId: "R48-T018",
      prNumber: "#100",
      exercise: "exercises/practice/high-scores",
      title: "Map the maintained files for high-scores",
      changes: "Added docs/maintenance/high-scores.md and tools/course_checks/r48-t018.py to validate .meta/config.json, tests.toml, and example.c.",
      rationale: "Clarifies hand-maintained vs synced vs vendored file lifecycles so CI and contributors edit the right source of truth.",
      url: "https://github.com/S-AI-Projects/c/pull/100"
    },
    {
      taskId: "R48-T019",
      prNumber: "#101",
      exercise: "exercises/practice/all-your-base",
      title: "Run all-your-base without altering its learner files",
      changes: "Built isolated test runner tools/course_checks/r48-t019.py supporting real, failing, empty, and stub scenarios plus maintenance docs.",
      rationale: "Executes the reference solution in a scratch directory, protecting learner starter files while propagating failures accurately.",
      url: "https://github.com/S-AI-Projects/c/pull/101"
    },
    {
      taskId: "R48-T020",
      prNumber: "#102",
      exercise: "exercises/practice/hello-world",
      title: "Explain the subtle contract cases in hello-world",
      changes: "Expanded exercises/practice/hello-world/.docs/hints.md with a decision table, C string literal semantics, and static storage duration notes.",
      rationale: "Separates specified contract behavior from implementation details around canonical test case af9ffe10-dc13-42d8-a742-e7bdafac449d.",
      url: "https://github.com/S-AI-Projects/c/pull/102"
    }
  ],

  projects: [
    {
      icon: "🗂️",
      status: "complete",
      statusLabel: "Python Systems",
      title: "minigit — Git Rebuilt from Scratch",
      problem: "Developers use Git daily without seeing how content-addressed storage, snapshots, and branches work under the hood.",
      architecture: "Built a zero-dependency Python CLI writing real Git-compatible zlib-compressed SHA-1 objects (blobs, trees, commits), a staging index, and branch refs readable by native Git.",
      role: "Sole author — designed and implemented the object store, CLI commands (init, add, commit), and README documentation.",
      tags: ["Python 3", "SHA-1 / zlib", "CLI", "Git Internals"],
      github: "https://github.com/TanmayaVerma08/minigit-Tanmaya",
      demo: "https://github.com/TanmayaVerma08/minigit-Tanmaya#readme"
    },
    {
      icon: "🔍",
      status: "complete",
      statusLabel: "Web App",
      title: "Perplexity Explorer",
      problem: "Understanding how language model perplexity behaves across token probabilities can be abstract without an interactive visual tool.",
      architecture: "Single-page client-side web application built with clean semantic HTML5, responsive CSS3, and interactive JavaScript visualizations.",
      role: "Sole author — built the layout, styling, and interactive exploration UI.",
      tags: ["HTML5", "CSS3", "JavaScript", "LLM Concepts"],
      github: "https://github.com/TanmayaVerma08/perplexity-explorer",
      demo: "https://github.com/TanmayaVerma08/perplexity-explorer"
    },
    {
      icon: "🌐",
      status: "complete",
      statusLabel: "Live on Vercel",
      title: "Interactive 3D Developer Portfolio",
      problem: "Present academic background, verified S&AI open-source pull requests, and technical skills in a fast, publicly accessible, interactive format.",
      architecture: "Static SPA powered by modular vanilla JS (data-driven DOM hydration), Three.js WebGL particle field + interactive 3D core, and an embedded zsh-style command terminal.",
      role: "Sole author — architected UI, 3D WebGL scenes, terminal emulator, and Vercel production deployment.",
      tags: ["HTML5", "CSS3", "JavaScript", "Three.js", "Vercel"],
      github: "https://github.com/TanmayaVerma08/portfolio",
      demo: "https://tanmaya-verma-portfolio.vercel.app"
    }
  ],

  timeline: [
    {
      period: "2026 — MAY 2030 (EXPECTED) · 1ST YEAR",
      title: "B.Tech in Computer Science & Engineering",
      org: "Newton School of Technology · Ajeenkya DY Patil University (ADYPU)",
      desc: "Pursuing undergraduate CSE coursework with hands-on focus on C programming, Python, web engineering, and foundational mathematics for AI & Machine Learning.",
      tags: ["B.Tech CSE", "Expected Graduation: May 2030", "Python & C", "AI/ML Track"],
      proofLabel: "GitHub Profile (@TanmayaVerma08)",
      proofUrl: "https://github.com/TanmayaVerma08"
    },
    {
      period: "NOVEMBER 2026 · VERIFIED ACHIEVEMENT",
      title: "S&AI Open-Source Contributor — 10 Verified Pull Requests",
      org: "S-AI-Projects/c Repository",
      desc: "Completed all 10 assigned engineering tasks (R48-T011 through R48-T020) covering C reference refactoring, O(1) complexity analysis, mutant testing, and isolated Python test runners.",
      tags: ["10 PRs (#93–#102)", "C", "Python", "CI & Testing"],
      proofLabel: "Verify All 10 PRs on GitHub",
      proofUrl: "https://github.com/S-AI-Projects/c/pulls?q=is%3Apr+author%3ATanmayaVerma08"
    },
    {
      period: "OCTOBER 24–25, 2026 · CERTIFICATE OF ACHIEVEMENT",
      title: "Hacktoberfest 26 — MLH + DEV & NST ADYPU",
      org: "Major League Hacking (MLH), DEV & Newton School of Technology (NST SDC)",
      desc: "Awarded Certificate of Achievement as a Participant in Hacktoberfest 26 hosted at Newton School of Technology, ADYPU, alongside verified open-source PR #2 in anshumanholkar/Hacktober-fest1.",
      tags: ["Hacktoberfest 26", "MLH + DEV", "Open Source", "PR #2"],
      proofLabel: "View Hacktoberfest Certificate",
      proofUrl: "https://drive.google.com/file/d/1jfJphZkGI2fESNix2P7YTfBo2YRyVlSt/view?usp=sharing"
    },
    {
      period: "2026 · CERTIFICATE OF PARTICIPATION",
      title: "VESTRA: The Last Market — Financial Trading Simulation",
      org: "Shark Sphere — Entrepreneurship Cell, Newton School of Technology, Pune",
      desc: "Represented Team TRADE_WIZARDS in VESTRA: The Last Market, demonstrating sharp decision-making, strategic market analysis, and teamwork in a live trading simulation (ID: VST-2080-5A016_m1).",
      tags: ["Team TRADE_WIZARDS", "Market Analysis", "Decision-Making", "Shark Sphere"],
      proofLabel: "View VESTRA Certificate",
      proofUrl: "https://drive.google.com/file/d/1ef3RER2HvvN2GrhO37I7DtcLrMImn31o/view?usp=drive_link"
    },
    {
      period: "OCTOBER 2026 · VERIFIED ACHIEVEMENT",
      title: "Open-Source Pull Request — Hacktoberfest Track",
      org: "anshumanholkar/Hacktober-fest1",
      desc: "Submitted and verified open-source contribution (PR #2) practicing collaborative Git branching, pull request workflows, and code review.",
      tags: ["Open Source", "Git & GitHub", "PR #2"],
      proofLabel: "Verify PR #2 on GitHub",
      proofUrl: "https://github.com/anshumanholkar/Hacktober-fest1/pull/2"
    }
  ]
};
