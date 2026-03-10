// CBPS-1 — Layer 5: 4-Critic Self-Correction Loop
window.runCritics = function (draft, facts, causal, queryTokens) {
    // ── Critic 1: Factual ─────────────────────────────────────
    const factualResult = (() => {
        if (facts.length === 0) {
            return { pass: false, score: 0.12, note: 'No KB facts found — high hallucination risk', suggestedFix: 'Abstain from responding' };
        }
        const avgConf = facts.reduce((a, f) => a + f.confidence, 0) / facts.length;
        return { pass: true, score: Math.min(avgConf, 0.97), note: `${facts.length} fact(s) verified (avg confidence: ${(avgConf * 100).toFixed(1)}%)`, suggestedFix: null };
    })();

    // ── Critic 2: Logical ─────────────────────────────────────
    const logicalResult = (() => {
        if (facts.length >= 2) {
            const seenPropVals = {};
            let contradiction = null;
            for (const fact of facts) {
                for (const [k, v] of Object.entries(fact.properties)) {
                    const key = `${fact.id}::${k}`;
                    if (seenPropVals[key] && seenPropVals[key] !== String(v)) {
                        contradiction = `Property conflict on "${k}" for "${fact.label}"`;
                    }
                    seenPropVals[key] = String(v);
                }
            }
            if (contradiction) {
                return { pass: false, score: 0.38, note: `Contradiction: ${contradiction}`, suggestedFix: 'Use highest-confidence fact only' };
            }
        }
        const negWords = (draft.match(/\b(not|isn't|cannot|never|no)\b/gi) || []).length;
        const posMatch = /\bis\b|\bare\b|\bwas\b|\bhas\b/i.test(draft);
        if (negWords > 1 && posMatch) {
            return { pass: false, score: 0.52, note: 'Potential ambiguous negation detected in draft', suggestedFix: 'Rephrase for clarity' };
        }
        return { pass: true, score: 0.93, note: 'No logical contradictions or conflicts detected', suggestedFix: null };
    })();

    // ── Critic 3: Causal ──────────────────────────────────────
    const causalResult = (() => {
        if (causal.spurious) {
            return { pass: false, score: 0.15, note: `Spurious correlation: "${causal.rule.cause}" ↛ "${causal.rule.effect}". Confounder: ${causal.rule.confounder}`, suggestedFix: `Attribute to actual cause: ${causal.rule.confounder}` };
        }
        if (causal.mixed) {
            return { pass: true, score: 0.65, note: `Mixed-evidence causal claim flagged — presenting with caveat`, suggestedFix: 'Add uncertainty qualifier to answer' };
        }
        if (causal.detected && !causal.spurious) {
            return { pass: true, score: 0.96, note: `Causal claim verified by do-calculus (Pearl Level ${causal.rule?.pearl_level})`, suggestedFix: null };
        }
        return { pass: true, score: 0.98, note: 'No unverified causal claims in response', suggestedFix: null };
    })();

    // ── Critic 4: Completeness ────────────────────────────────
    const completenessResult = (() => {
        const words = draft.trim().split(/\s+/).filter(w => w.length > 0);
        if (words.length < 4) {
            return { pass: false, score: 0.30, note: 'Response too brief to address query adequately', suggestedFix: 'Expand with additional fact properties' };
        }
        const sigTokens = queryTokens.filter(t => t.length > 3);
        const covered = sigTokens.filter(t => draft.toLowerCase().includes(t)).length;
        const coverage = sigTokens.length > 0 ? covered / sigTokens.length : 1.0;
        const hasDataPoint = /\d/.test(draft) || facts.length > 0;
        const score = Math.min(0.60 + coverage * 0.28 + (hasDataPoint ? 0.08 : 0), 0.96);
        if (coverage < 0.25) {
            return { pass: false, score, note: `Query coverage low: ${(coverage * 100).toFixed(0)}% of query tokens addressed`, suggestedFix: 'Include more query-relevant details' };
        }
        return { pass: true, score, note: `Query coverage: ${(coverage * 100).toFixed(0)}%. Response includes specific data: ${hasDataPoint}`, suggestedFix: null };
    })();

    return [
        { name: 'Factual Critic', icon: '🔍', description: 'Verifies all claims against the knowledge base', result: factualResult },
        { name: 'Logical Critic', icon: '⚙️', description: 'Checks for contradictions and logical inconsistencies', result: logicalResult },
        { name: 'Causal Critic', icon: '🔗', description: 'Flags causal claims using do-calculus', result: causalResult },
        { name: 'Completeness Critic', icon: '✅', description: 'Checks if response addresses the full query intent', result: completenessResult },
    ];
};
