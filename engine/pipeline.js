// CBPS-1 — Main Pipeline Orchestrator (all 6 layers)
window.runPipeline = function (query) {
    const t0 = performance.now();
    const timings = {};

    // Layer 1: SSM Encoder
    let t = performance.now();
    const encoded = window.ssmEncode(query);
    timings.encoder = (performance.now() - t).toFixed(2);

    // Layer 2: Knowledge Graph Query
    t = performance.now();
    const kg = window.queryKnowledge(encoded.tokens, query);
    timings.knowledge = (performance.now() - t).toFixed(2);

    // Layer 3: Causal Check
    t = performance.now();
    const causal = window.checkCausal(query);
    timings.causal = (performance.now() - t).toFixed(2);

    // Layer 4: Deductive Reasoning
    t = performance.now();
    const reasoning = window.reason(query, kg.facts, causal);
    timings.reasoning = (performance.now() - t).toFixed(2);

    // Generate draft answer
    let draft = '';
    if (reasoning.proven && kg.facts.length > 0) {
        const fact = kg.facts[0];
        const allProps = Object.entries(fact.properties);
        const queryW = encoded.tokens;
        const relevant = allProps.filter(([k]) => queryW.some(w => k.includes(w) || w.includes(k)));
        const propsToShow = relevant.length > 0 ? relevant.slice(0, 4) : allProps.slice(0, 4);
        const propStr = propsToShow.map(([k, v]) => `${k.replace(/_/g, ' ')}: ${v}`).join('; ');
        draft = `${fact.label} — ${propStr}. [Source: ${fact.source}]`;
    } else if (causal.detected && !causal.spurious && causal.rule) {
        const fact = kg.facts[0];
        const factPart = fact ? ` ${fact.label}: ${Object.values(fact.properties).slice(0, 2).join(', ')}.` : '';
        draft = `${causal.rule.cause} → ${causal.rule.effect}: ${causal.explanation}${factPart}`;
    } else if (causal.detected && causal.spurious) {
        draft = `Apparent relationship between ${causal.rule.cause} and ${causal.rule.effect}. ${causal.explanation}`;
    } else {
        draft = kg.facts.length > 0
            ? `${kg.facts[0].label} — ${Object.entries(kg.facts[0].properties).slice(0, 3).map(([k, v]) => `${k.replace(/_/g, ' ')}: ${v}`).join('; ')}. [Source: ${kg.facts[0].source}]`
            : 'No verified information found for this query.';
    }

    // Layer 5: 4-Critic Loop
    t = performance.now();
    const critics = window.runCritics(draft, kg.facts, causal, encoded.tokens);
    timings.critics = (performance.now() - t).toFixed(2);

    // Layer 6: Conformal Uncertainty
    t = performance.now();
    const uncertainty = window.estimateUncertainty(kg.facts, critics, causal);
    timings.uncertainty = (performance.now() - t).toFixed(2);

    // Final decision gate
    let finalAnswer, status;
    if (!uncertainty.shouldRespond) {
        finalAnswer = `⚠️ ABSTAINING: Confidence ${(uncertainty.confidence * 100).toFixed(1)}% is below the ${(uncertainty.threshold * 100).toFixed(0)}% threshold (critics passed: ${uncertainty.passCount}/4). The system cannot verify this with sufficient certainty — abstaining to prevent hallucination.`;
        status = 'ABSTAINED';
    } else if (causal.spurious) {
        finalAnswer = `⚠️ CAUSAL CORRECTION: Do-calculus analysis reveals a spurious correlation. ${causal.explanation}`;
        status = 'CAUSAL_CORRECTED';
    } else if (causal.mixed) {
        finalAnswer = `⚠️ MIXED EVIDENCE: ${causal.explanation} Proceed with caution.`;
        status = 'CAUSAL_CORRECTED';
    } else {
        finalAnswer = `✓ ${draft}`;
        status = 'VERIFIED';
    }

    return {
        query, encoded, kg, causal, reasoning, critics, uncertainty,
        draft, finalAnswer, status, timings,
        elapsed: (performance.now() - t0).toFixed(2),
        complexity: `O(n) SSM + O(log n) KG + O(d) reasoning = O(n) overall`,
    };
};
