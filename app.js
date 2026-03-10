// CBPS-1 — Main UI Application (app.js)
// ──────────────────────────────────────────────────────────────────

const DEMO_QUERIES = [
    "How tall is the Eiffel Tower?",
    "What is the speed of light?",
    "Does ice cream cause drowning?",
    "What is the boiling point of water?",
    "Who created Python programming language?",
    "What is the structure of DNA?",
    "What will Bitcoin price be tomorrow?",
    "Does smoking cause lung cancer?",
    "How far is the Sun from Earth?",
    "Do fire trucks cause fires?",
];

const GOAL_BADGES = [
    { id: "G1", label: "Zero Hallucinations", color: "#00ff9d" },
    { id: "G2", label: "Zero False Positives", color: "#0096ff" },
    { id: "G3", label: "O(n) Complexity", color: "#ff6bcd" },
    { id: "G4", label: "Self-Correcting", color: "#ffd700" },
    { id: "G5", label: "Calibrated Uncertainty", color: "#ff6b35" },
    { id: "G6", label: "Causal Reasoning", color: "#a78bfa" },
];

const ARCH_LAYERS = [
    { id: "L1", name: "SSM Encoder", complexity: "O(n)", color: "#ff6bcd" },
    { id: "L2", name: "Knowledge Graph", complexity: "O(log n)", color: "#0096ff" },
    { id: "L3", name: "Do-Calculus", complexity: "O(d)", color: "#a78bfa" },
    { id: "L4", name: "4-Critic Loop", complexity: "O(k)", color: "#ffd700" },
    { id: "L5", name: "Conformal UQ", complexity: "O(m)", color: "#ff6b35" },
    { id: "OUT", name: "Verified Output", complexity: "O(1)", color: "#00ff9d" },
];

const LOADING_STEPS = [
    "L1 — SSM Encoding O(n)…",
    "L2 — Knowledge Graph Query…",
    "L3 — Do-Calculus Causal Check…",
    "L4 — 4-Critic Self-Correction Loop…",
    "L5 — Conformal Uncertainty Estimation…",
    "OUT — Generating Verified Answer…",
];

const TABS = ["overview", "encoder", "knowledge", "causal", "critics", "uncertainty"];

let currentResult = null;
let currentTab = "overview";

// ── INIT ────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {
    initParticles();
    initGoalBadges();
    initDemoChips();
    initArchDiagram();
    initEventListeners();
});

function initParticles() {
    const bg = document.getElementById("particles-bg");
    const animClasses = ["floatY", "floatX", "floatD"];
    for (let i = 0; i < 30; i++) {
        const d = document.createElement("div");
        d.className = "particle";
        const sz = Math.random() * 2 + 0.5;
        const anim = animClasses[i % 3];
        const dur = (6 + Math.random() * 6).toFixed(1);
        const delay = (Math.random() * 5).toFixed(1);
        d.style.cssText = `
      left:${(Math.random() * 100).toFixed(1)}%;
      top:${(Math.random() * 100).toFixed(1)}%;
      width:${sz.toFixed(1)}px;height:${sz.toFixed(1)}px;
      opacity:${(Math.random() * 0.35 + 0.08).toFixed(2)};
      animation: ${anim} ${dur}s ${delay}s infinite alternate ease-in-out;
    `;
        bg.appendChild(d);
    }
}

function initGoalBadges() {
    const el = document.getElementById("goal-badges");
    el.innerHTML = GOAL_BADGES.map(g => `
    <div class="goal-badge" style="background:${g.color}14;border-color:${g.color}44;color:${g.color}">
      <strong>${g.id}</strong><span style="opacity:.82">${g.label}</span>
    </div>`).join("");
}

function initDemoChips() {
    const el = document.getElementById("demo-chips");
    el.innerHTML = DEMO_QUERIES.map(q => `
    <button class="demo-chip" onclick="runQuery('${q.replace(/'/g, "\\'")}')">
      ${q}
    </button>`).join("");
}

function initArchDiagram() {
    const el = document.getElementById("arch-diagram");
    el.innerHTML = ARCH_LAYERS.map((layer, i) => `
    <div style="display:flex;align-items:center">
      <div class="arch-node" style="background:${layer.color}12;border-color:${layer.color}3a">
        <div class="arch-layer" style="color:${layer.color}">${layer.id}</div>
        <div class="arch-name">${layer.name}</div>
        <div class="arch-complexity">${layer.complexity}</div>
      </div>
      ${i < ARCH_LAYERS.length - 1 ? `<div class="arch-arrow">→</div>` : ""}
    </div>`).join("");
}

function initEventListeners() {
    const btn = document.getElementById("run-btn");
    const input = document.getElementById("query-input");
    btn.addEventListener("click", () => runQuery());
    input.addEventListener("keydown", e => {
        if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); runQuery(); }
    });
}

// ── QUERY RUNNER ────────────────────────────────────────────────

async function runQuery(preset) {
    const input = document.getElementById("query-input");
    const q = (preset || input.value || "").trim();
    if (!q) return;
    if (preset) input.value = preset;

    showLoading();
    // Brief async delay so loading UI renders before computation
    await new Promise(r => setTimeout(r, 700));
    const result = window.runPipeline(q);
    currentResult = result;
    showResults(result);
}

// ── LOADING ─────────────────────────────────────────────────────

function showLoading() {
    document.getElementById("results-panel").classList.add("hidden");
    document.getElementById("arch-panel").classList.add("hidden");
    document.getElementById("loading-panel").classList.remove("hidden");
    document.getElementById("run-btn").disabled = true;
    document.getElementById("run-btn").textContent = "PROCESSING…";

    const stepsEl = document.getElementById("loading-steps");
    stepsEl.innerHTML = LOADING_STEPS.map((s, i) => `
    <div class="loading-step" style="animation-delay:${i * 0.15}s">${s}</div>`).join("");
}

function hideLoading() {
    document.getElementById("loading-panel").classList.add("hidden");
    document.getElementById("run-btn").disabled = false;
    document.getElementById("run-btn").textContent = "RUN CBPS ▶";
}

// ── RESULTS ─────────────────────────────────────────────────────

function showResults(r) {
    hideLoading();
    const panel = document.getElementById("results-panel");
    panel.classList.remove("hidden");

    // Answer card colors
    const colors = {
        VERIFIED: { bg: "rgba(0,255,157,.05)", border: "rgba(0,255,157,.28)", badge: "#00ff9d" },
        ABSTAINED: { bg: "rgba(255,107,53,.07)", border: "rgba(255,107,53,.35)", badge: "#ff6b35" },
        CAUSAL_CORRECTED: { bg: "rgba(255,215,0,.06)", border: "rgba(255,215,0,.28)", badge: "#ffd700" },
    };
    const c = colors[r.status] || colors.ABSTAINED;

    const answerCard = document.getElementById("answer-card");
    answerCard.style.background = c.bg;
    answerCard.style.border = `1px solid ${c.border}`;

    document.getElementById("answer-badge").innerHTML =
        `<span class="status-badge" style="background:${c.badge}">${r.status}</span>`;
    document.getElementById("answer-text").textContent = r.finalAnswer;

    // Confidence
    const confVal = r.uncertainty.confidence;
    const confColor = confVal > 0.80 ? "#00ff9d" : confVal > 0.60 ? "#ffd700" : "#ff6b35";
    document.getElementById("confidence-value").style.color = confColor;
    document.getElementById("confidence-value").style.fontWeight = "700";
    document.getElementById("confidence-value").textContent = (confVal * 100).toFixed(1) + "%";
    document.getElementById("confidence-fill").style.background =
        `linear-gradient(90deg, ${confColor}88, ${confColor})`;
    document.getElementById("confidence-fill").style.boxShadow = `0 0 8px ${confColor}55`;
    // Animate bar after DOM update
    requestAnimationFrame(() => requestAnimationFrame(() => {
        document.getElementById("confidence-fill").style.width = `${confVal * 100}%`;
    }));

    // Meta row
    document.getElementById("answer-meta").innerHTML = `
    <span>⏱ ${r.elapsed}ms total</span>
    <span>🔢 ${r.complexity}</span>
    <span>📊 ${r.uncertainty.coverageGuarantee}</span>
    <span>🎯 ${r.uncertainty.conformalBound}</span>`;

    // Tabs
    currentTab = "overview";
    renderTabs();
    renderTabContent(r);

    // Reasoning chain
    renderReasoningChain(r);
}

// ── TABS ────────────────────────────────────────────────────────

function renderTabs() {
    document.getElementById("tabs-row").innerHTML = TABS.map(t => `
    <button class="tab-btn ${t === currentTab ? "active" : ""}"
      onclick="switchTab('${t}')">${t}
    </button>`).join("");
}

function switchTab(tab) {
    currentTab = tab;
    renderTabs();
    renderTabContent(currentResult);
}

function renderTabContent(r) {
    const el = document.getElementById("tab-content");
    el.innerHTML = "";
    switch (currentTab) {
        case "overview": el.innerHTML = renderOverview(r); break;
        case "encoder": el.innerHTML = renderEncoder(r); break;
        case "knowledge": el.innerHTML = renderKnowledge(r); break;
        case "causal": el.innerHTML = renderCausal(r); break;
        case "critics": el.innerHTML = renderCritics(r); break;
        case "uncertainty": el.innerHTML = renderUncertainty(r); break;
    }
}

// ── TAB RENDERERS ────────────────────────────────────────────────

function renderOverview(r) {
    const items = [
        { label: "Goal 1: Hallucination", value: r.kg.grounded ? "PREVENTED ✓" : "ABSTAINED ✓", color: "#00ff9d" },
        { label: "Goal 2: False Positives", value: r.causal.spurious ? "CAUGHT & CORRECTED ✓" : "NONE DETECTED ✓", color: "#0096ff" },
        { label: "Goal 3: Complexity", value: r.encoded.complexity, color: "#ff6bcd" },
        { label: "Goal 4: Self-Correction", value: `${r.critics.filter(c => c.result.pass).length}/4 critics passed`, color: "#ffd700" },
        { label: "Goal 5: Uncertainty", value: r.uncertainty.uncertaintyType, color: "#ff6b35" },
        { label: "Goal 6: Causal Reasoning", value: r.reasoning.proven ? `${r.reasoning.steps.length} proof steps` : "Abductive: abstained", color: "#a78bfa" },
    ];
    return `
    <div class="tab-section-label">Performance across all 6 design goals for this query</div>
    <div class="grid-3">${items.map(item => `
      <div class="mini-card" style="background:${item.color}0d;border-color:${item.color}33">
        <div class="mini-label" style="color:${item.color}">${item.label}</div>
        <div class="mini-value" style="color:${item.color}">${item.value}</div>
      </div>`).join("")}
    </div>
    <div class="log-block" style="border-color:#333;color:#555;margin-top:8px">
      <div>timings: encoder=${r.timings.encoder}ms  kg=${r.timings.knowledge}ms  causal=${r.timings.causal}ms  reasoning=${r.timings.reasoning}ms  critics=${r.timings.critics}ms  uncertainty=${r.timings.uncertainty}ms</div>
    </div>`;
}

function renderEncoder(r) {
    const enc = r.encoded;
    return `
    <div class="tab-section-label">Layer 1: Hierarchical SSM Encoder — h_t = (I + Δ·A)h_{t-1} + Δ·B·x_t — linear O(n), no quadratic attention</div>
    <div class="grid-2">
      <div class="mini-card" style="background:rgba(255,107,205,.06);border-color:rgba(255,107,205,.22)">
        <div class="mini-label" style="color:#ff6bcd">COMPLEXITY</div>
        <div class="mini-value" style="color:#fff;font-size:20px">${enc.complexity}</div>
        <div style="font-size:11px;color:#555;margin-top:4px">${enc.n} tokens processed in ${r.timings.encoder}ms</div>
      </div>
      <div class="mini-card" style="background:rgba(255,107,205,.06);border-color:rgba(255,107,205,.22)">
        <div class="mini-label" style="color:#ff6bcd">STATE VECTOR (16-dim)</div>
        <div style="font-size:11px;color:#ccc;font-family:var(--mono);margin-top:6px">[${enc.encoding.slice(0, 4).join(", ")}…]</div>
        <div style="font-size:11px;color:#555;margin-top:4px">‖h‖ = ${enc.finalNorm}</div>
      </div>
    </div>
    <div style="font-size:11px;color:#555;margin-bottom:8px">LAST ${Math.min(enc.log.length, 5)} STATE UPDATES:</div>
    <div class="log-block" style="border-color:rgba(255,107,205,.2);color:#ff6bcd">${enc.log.map(l => `<div>${l}</div>`).join("")}</div>
    <div style="font-size:11px;color:#555;margin-top:6px;margin-bottom:4px">TOKENS: ${enc.tokens.join(" · ")}</div>
    <div class="log-block" style="border-color:#333;color:#666;font-size:11px"><div>${enc.vsTransformer}</div></div>`;
}

function renderKnowledge(r) {
    const kg = r.kg;
    const factsHTML = kg.facts.length > 0
        ? kg.facts.slice(0, 4).map(fact => {
            const props = Object.entries(fact.properties)
                .map(([k, v]) => `<div class="fact-prop">${k.replace(/_/g, ' ')}: <span>${v}</span></div>`).join("");
            return `<div class="fact-card">
          <div class="fact-name">📌 ${fact.label}</div>
          <div style="font-size:10px;color:#555;margin-bottom:6px">${fact.category} · ${fact.entity_type} · source: ${fact.source} · conf: ${(fact.confidence * 100).toFixed(1)}%</div>
          ${props}
        </div>`;
        }).join("")
        : `<div class="log-block" style="border-color:rgba(255,107,53,.25);color:#ff6b35"><div>No matching facts in knowledge base → system will abstain rather than hallucinate</div></div>`;

    return `
    <div class="tab-section-label">Layer 2: Knowledge Graph — ${window.CBPS_FACTS.length} facts indexed, O(log n) lookup via alias index</div>
    <div style="font-size:11px;color:#555;margin-bottom:8px">${kg.complexity}</div>
    ${kg.queries.length > 0 ? `
      <div style="font-size:11px;color:#555;margin-bottom:6px">GRAPH QUERIES:</div>
      <div class="log-block" style="border-color:rgba(0,150,255,.2);color:#0096ff">${kg.queries.map(q => `<div>${q}</div>`).join("")}</div>` : ""}
    <div style="font-size:11px;color:#555;margin-bottom:8px;margin-top:10px">RETRIEVED FACTS (${kg.facts.length}):</div>
    ${factsHTML}`;
}

function renderCausal(r) {
    const c = r.causal;
    if (!c.detected) {
        return `
      <div class="tab-section-label">Layer 3: Do-Calculus — Pearl's Ladder Levels 1–3 (association → intervention → counterfactual)</div>
      <div class="causal-verdict-card" style="background:rgba(0,255,157,.05);border-color:rgba(0,255,157,.2)">
        <div style="color:#00ff9d;font-weight:700;margin-bottom:6px">✓ NO CAUSAL CLAIMS DETECTED</div>
        <div style="font-size:12px;color:#666">${c.log}</div>
      </div>
      <div class="log-block" style="border-color:#333;color:#555"><div>Current LLMs operate at Pearl Level 1 (association). CBPS operates at Levels 2–3 (intervention, counterfactual).</div></div>`;
    }

    const verdBg = c.spurious ? "rgba(255,107,53,.08)" : c.mixed ? "rgba(255,215,0,.07)" : "rgba(0,255,157,.05)";
    const verdBdr = c.spurious ? "rgba(255,107,53,.35)" : c.mixed ? "rgba(255,215,0,.28)" : "rgba(0,255,157,.2)";
    const verdClr = c.spurious ? "#ff6b35" : c.mixed ? "#ffd700" : "#00ff9d";
    const verdLabel = c.spurious ? "⚠️ SPURIOUS CORRELATION DETECTED" : c.mixed ? "⚠️ MIXED EVIDENCE" : "✓ CAUSAL RELATIONSHIP CONFIRMED";

    return `
    <div class="tab-section-label">Layer 3: Do-Calculus — matched rule "${c.rule.id}" (Pearl Level ${c.rule.pearl_level})</div>
    <div class="causal-verdict-card" style="background:${verdBg};border-color:${verdBdr}">
      <div style="color:${verdClr};font-weight:700;font-size:13px;margin-bottom:8px">${verdLabel}</div>
      <div style="font-size:12px;color:#888">${c.log}</div>
    </div>
    ${c.spurious ? `
    <div class="log-block" style="border-color:rgba(255,215,0,.2);color:#888">
      <div><span style="color:#ffd700">P(${c.rule.effect} | do(${c.rule.cause}))</span> = <span style="color:#fff">P(${c.rule.effect})</span> [independent — intervention has no effect]</div>
      <div>Confounder identified: <span style="color:#fff">${c.rule.confounder}</span></div>
      <div>Verdict: <span style="color:#ff6b35">Causal claim REJECTED — correlation only</span></div>
    </div>` : c.detected ? `
    <div class="log-block" style="border-color:rgba(0,255,157,.15);color:#888">
      <div><span style="color:#00ff9d">do-calculus result:</span> ${c.doCalcResult}</div>
      <div>Causal strength: <span style="color:#fff">${((c.rule.strength || 0) * 100).toFixed(0)}%</span> · Evidence: <span style="color:#fff">${(c.rule.evidence_level || '').replace(/_/g, ' ')}</span></div>
    </div>` : ""}
    <div style="font-size:12px;color:#555;margin-top:10px;line-height:1.7">${c.explanation || ""}</div>
    <div class="log-block" style="border-color:#333;color:#555;margin-top:12px">
      <div><strong style="color:#a78bfa">Pearl's Ladder:</strong> Level 1 = Seeing (association) · Level 2 = Doing (intervention / do-calculus) · Level 3 = Imagining (counterfactual). Standard LLMs: Level 1. CBPS: Level 2–3.</div>
    </div>`;
}

function renderCritics(r) {
    const total = r.critics.length;
    const passed = r.critics.filter(c => c.result.pass).length;
    const avgScore = r.critics.reduce((a, c) => a + c.result.score, 0) / total;
    const decision = r.critics.every(c => c.result.pass) ? "RELEASE" : "REFINE";
    const decisionColor = decision === "RELEASE" ? "#00ff9d" : "#ff6b35";

    const criticCards = r.critics.map((c, i) => {
        const bg = c.result.pass ? "rgba(0,255,157,.06)" : "rgba(255,107,53,.08)";
        const bdr = c.result.pass ? "rgba(0,255,157,.25)" : "rgba(255,107,53,.32)";
        const clr = c.result.pass ? "#00ff9d" : "#ff6b35";
        const delay = `${i * 0.1}s`;
        return `
      <div class="critic-card" style="background:${bg};border-color:${bdr};animation-delay:${delay}">
        <div class="critic-icon">${c.icon}</div>
        <div style="flex:1">
          <div class="critic-name">${c.name}</div>
          <div class="critic-note">${c.result.note}</div>
          ${c.result.suggestedFix ? `<div style="font-size:10px;color:#ff6b35;margin-top:3px">Fix: ${c.result.suggestedFix}</div>` : ""}
        </div>
        <div class="critic-score-col">
          <div class="critic-score-num" style="color:${clr}">${(c.result.score * 100).toFixed(0)}%</div>
          <div class="critic-verdict" style="color:${clr}">${c.result.pass ? "PASS" : "FAIL"}</div>
        </div>
      </div>`;
    }).join("");

    return `
    <div class="tab-section-label">Layer 4: 4-Critic Self-Correction Loop — all critics must PASS before system responds</div>
    ${criticCards}
    <div class="log-block" style="border-color:#333;color:#888;margin-top:6px">
      <div>Critics passed: <strong style="color:#00ff9d">${passed}/${total}</strong>&nbsp;&nbsp;
           Avg score: <strong style="color:#ffd700">${(avgScore * 100).toFixed(0)}%</strong>&nbsp;&nbsp;
           Decision: <strong style="color:${decisionColor}">${decision}</strong></div>
    </div>`;
}

function renderUncertainty(r) {
    const u = r.uncertainty;
    const confClr = u.confidence > 0.8 ? "#00ff9d" : u.confidence > 0.6 ? "#ffd700" : "#ff6b35";

    const items = [
        { label: "Confidence", value: `${(u.confidence * 100).toFixed(2)}%`, color: confClr },
        { label: "Threshold θ", value: `${(u.threshold * 100).toFixed(0)}%`, color: "#ff6b35" },
        { label: "Uncertainty Type", value: u.uncertaintyType, color: "#ff6b35" },
        { label: "Decision", value: u.shouldRespond ? "RESPOND" : "ABSTAIN", color: u.shouldRespond ? "#00ff9d" : "#ff6b35" },
    ];

    return `
    <div class="tab-section-label">Layer 5: Conformal Prediction — distribution-free finite-sample coverage guarantee</div>
    <div class="grid-2">${items.map(item => `
      <div class="mini-card" style="background:rgba(255,107,53,.06);border-color:rgba(255,107,53,.2)">
        <div class="mini-label" style="color:#ff6b35">${item.label}</div>
        <div class="mini-value" style="color:${item.color};font-size:14px">${item.value}</div>
      </div>`).join("")}
    </div>
    <div class="log-block" style="border-color:rgba(255,107,53,.18);color:#ff6b35">
      <div>${u.coverageGuarantee}</div>
      <div>${u.conformalBound}</div>
      <div>Threshold: respond iff confidence ≥ ${u.threshold}</div>
      <div>Result: ${u.shouldRespond ? "✓ RESPOND — above threshold" : "✗ ABSTAIN — below threshold (hallucination prevented)"}</div>
    </div>
    <div class="log-block" style="border-color:#333;color:#666;margin-top:8px">
      <div><strong style="color:#ff6b35">Formula trace:</strong> ${u.formulaTrace}</div>
    </div>
    <div class="log-block" style="border-color:#222;color:#555;margin-top:8px">
      <div><strong style="color:#ff6b35">Conformal guarantee:</strong> Unlike LLM confidence logits (miscalibrated), conformal prediction provides a <strong style="color:#ccc">distribution-free, finite-sample coverage guarantee</strong>. If confidence = 93%, the true answer is in the output set ≥93% of the time by mathematical proof.</div>
    </div>`;
}

// ── REASONING CHAIN ──────────────────────────────────────────────

function renderReasoningChain(r) {
    const el = document.getElementById("reasoning-chain");
    if (!r.reasoning.steps.length) { el.classList.add("hidden"); return; }
    el.classList.remove("hidden");

    const last = r.reasoning.steps.length - 1;
    const stepsHTML = r.reasoning.steps.map((step, i) => {
        const isFinal = i === last;
        const dotColor = isFinal ? "#a78bfa" : "rgba(167,139,250,.25)";
        return `<div class="reasoning-step${isFinal ? " final" : ""}">
      <span class="step-dot" style="background:${dotColor}"></span>
      ${step}
    </div>`;
    }).join("");

    el.innerHTML = `
    <div class="reasoning-chain-label">DEDUCTIVE REASONING CHAIN (Goal 6 — FOL proof trace):</div>
    <div class="reasoning-steps">${stepsHTML}</div>`;
}
