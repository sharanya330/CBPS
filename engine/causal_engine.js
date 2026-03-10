// CBPS-1 — Layer 3: Do-Calculus Causal Engine
window.checkCausal = function (text) {
    const lower = text.toLowerCase().replace(/[^\w\s]/g, ' ');
    const words = lower.split(/\s+/);

    // Check each causal rule
    for (const rule of window.CBPS_CAUSAL_GRAPH) {
        const allTerms = [rule.cause, rule.effect, ...(rule.alternates_cause || [])];
        const matched = allTerms.filter(term => lower.includes(term));
        if (matched.length === 0) continue;

        // Compute do-calculus verdict
        let doCalcResult, explanation, pValue;
        if (rule.verdict === 'NO_CAUSATION') {
            doCalcResult = `P(${rule.effect} | do(${rule.cause})) = P(${rule.effect})`;
            pValue = 'independent';
            explanation = `Spurious correlation detected. ${rule.correction}`;
        } else if (rule.verdict === 'CAUSATION') {
            doCalcResult = `P(${rule.effect} | do(${rule.cause})) >> P(${rule.effect})`;
            pValue = `causal (strength ${(rule.strength * 100).toFixed(0)}%)`;
            explanation = `Causal mechanism confirmed (${rule.evidence_level.replace(/_/g, ' ')}). ${rule.mechanism}`;
        } else {
            doCalcResult = `P(${rule.effect} | do(${rule.cause})) ≈ P(${rule.effect}) [weak/uncertain]`;
            pValue = 'debated';
            explanation = `Mixed evidence. ${rule.mechanism || ''}`;
        }

        return {
            detected: true,
            rule,
            doCalcResult,
            pValue,
            explanation,
            spurious: rule.verdict === 'NO_CAUSATION',
            mixed: rule.verdict === 'MIXED',
            log: `do-calculus [Pearl Level ${rule.pearl_level}]: ${doCalcResult}`,
            matchedTerms: matched,
        };
    }

    return {
        detected: false, spurious: false, mixed: false,
        log: 'No causal relationships detected — query is not causal in nature',
        doCalcResult: null, explanation: null,
    };
};
