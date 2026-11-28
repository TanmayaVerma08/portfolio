/* ============================================================
   INTERACTIVE TERMINAL — About Section
   ============================================================ */

(function () {
  const outputEl = document.getElementById("terminal-output");
  const inputEl = document.getElementById("terminal-input");
  const terminalWin = document.getElementById("about-terminal");

  if (!outputEl || !inputEl) return;

  const COMMANDS = {
    help: () =>
      `Available commands:
  <span class="cyan">whoami</span>    — About Tanmaya Verma
  <span class="cyan">edu</span>       — University &amp; graduation timeline
  <span class="cyan">prs</span>       — S&amp;AI-Projects/c pull requests (R48-T011..T020)
  <span class="cyan">skills</span>    — Languages &amp; verified technical stack
  <span class="cyan">goals</span>     — AI/ML &amp; internship goals
  <span class="cyan">contact</span>   — Email, GitHub &amp; LinkedIn
  <span class="cyan">clear</span>     — Clear terminal screen`,

    whoami: () =>
      `<span class="green-text">Tanmaya Verma</span> // 1st Year CSE Student &amp; Aspiring AI/ML Engineer
Studying at Newton School of Technology, Ajeenkya DY Patil University.
GitHub: <span class="cyan">@TanmayaVerma08</span> | Status: <span class="green-text">Open to Internships</span>`,

    edu: () =>
      `University : <span class="cyan">Newton School of Technology, ADYPU</span>
Degree     : B.Tech in Computer Science &amp; Engineering
Year       : 1st Year (Expected Graduation: May 2030)
Focus      : C, Python, Git Internals, Web Dev &amp; AI/ML`,

    prs: () =>
      `Repo       : <span class="cyan">github.com/S-AI-Projects/c</span>
Submitted  : <span class="green-text">10 Pull Requests (PR #93 – PR #102)</span>
Task IDs   : R48-T011 to R48-T020 (tests, hints, C refactoring, O(1) scaling)`,

    skills: () =>
      `Languages  : <span class="cyan">Python (minigit), C (S&amp;AI PRs), JavaScript</span>
Web        : <span class="cyan">HTML5, CSS3, Three.js</span>
Tooling    : <span class="cyan">Git &amp; GitHub, Mutant Testing, Isolated Test Runners</span>`,

    goals: () =>
      `Short-Term : Land a Software Engineering or AI/ML internship.
Mid-Term   : Deepen DSA, systems programming, and ML foundations.
Long-Term  : Engineer reliable, impactful AI systems.`,

    contact: () =>
      `Email    : <span class="cyan">e26b07f0886@adypu.edu.in</span>
GitHub   : <span class="cyan">github.com/TanmayaVerma08</span>
LinkedIn : <span class="cyan">linkedin.com/in/tanmaya-verma-55a87842a</span>`,

    ls: () => `about.md   skills.json   sai_prs.log   projects/   education.log   contact.txt`,

    sudo: () => `Visitor permissions are read-only — reach out via #contact!`
  };

  function appendOutput(cmd, responseHtml) {
    const cmdLine = document.createElement("div");
    cmdLine.className = "terminal-line";
    cmdLine.innerHTML = `<span class="prompt">visitor@tanmaya-box:~$</span><span class="cmd-text"></span>`;
    cmdLine.querySelector(".cmd-text").textContent = cmd;
    outputEl.appendChild(cmdLine);

    if (responseHtml) {
      const resp = document.createElement("div");
      resp.className = "terminal-response";
      resp.innerHTML = responseHtml;
      outputEl.appendChild(resp);
    }

    outputEl.scrollTop = outputEl.scrollHeight;
  }

  inputEl.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const raw = inputEl.value.trim();
    inputEl.value = "";
    if (!raw) return;

    const cmd = raw.toLowerCase();
    if (cmd === "clear") {
      outputEl.innerHTML = "";
      return;
    }

    if (COMMANDS[cmd]) {
      appendOutput(raw, COMMANDS[cmd]());
    } else {
      appendOutput(
        raw,
        `zsh: command not found: <span class="cyan">${raw.replace(/</g, "&lt;")}</span>. Type <span class="cyan">'help'</span> to see available commands.`
      );
    }
  });

  if (terminalWin) {
    terminalWin.addEventListener("click", () => inputEl.focus());
  }
})();
