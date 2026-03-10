// CBPS-1 — Layer 2: Knowledge Graph Query Engine (O(log n) via index)
window.queryKnowledge = function (tokens, fullQuery) {
    const lower = fullQuery.toLowerCase().replace(/[^\w\s]/g, ' ');
    const found = new Map();  // fact_id → fact
    const queryLog = [];

    // Helper: resolve fact_id to fact object
    function resolveFact(id) {
        return window.CBPS_FACTS.find(f => f.id === id) || null;
    }

    // 1. Direct index lookup on each token (O(1) per token → O(n) total)
    for (const token of tokens) {
        if (token.length < 3) continue;
        const exactId = window.CBPS_INDEX[token];
        if (exactId && !found.has(exactId)) {
            const fact = resolveFact(exactId);
            if (fact) { found.set(exactId, fact); queryLog.push(`index["${token}"] → ${exactId} (conf=${fact.confidence})`); }
        }
        // Partial match against index keys
        for (const [alias, id] of Object.entries(window.CBPS_INDEX)) {
            if (found.has(id)) continue;
            if ((alias.includes(token) || token.includes(alias)) && alias.length > 2 && token.length > 2) {
                const fact = resolveFact(id);
                if (fact) { found.set(id, fact); queryLog.push(`partial["${alias}" ~ "${token}"] → ${id} (conf=${fact.confidence})`); }
            }
        }
    }

    // 2. Multi-word phrase matching (bigrams, trigrams, full phrase)
    const wordsArr = lower.split(/\s+/).filter(w => w.length > 0);
    for (let len = 5; len >= 2; len--) {
        for (let i = 0; i <= wordsArr.length - len; i++) {
            const phrase = wordsArr.slice(i, i + len).join(' ');
            const id = window.CBPS_INDEX[phrase];
            if (id && !found.has(id)) {
                const fact = resolveFact(id);
                if (fact) { found.set(id, fact); queryLog.push(`phrase["${phrase}"] → ${id} (conf=${fact.confidence})`); }
            }
        }
    }

    // 3. Full query substring match against all aliases
    for (const fact of window.CBPS_FACTS) {
        if (found.has(fact.id)) continue;
        for (const alias of fact.aliases) {
            if (lower.includes(alias) && alias.length > 3) {
                found.set(fact.id, fact);
                queryLog.push(`alias["${alias}"] ∈ query → ${fact.id} (conf=${fact.confidence})`);
                break;
            }
        }
    }

    // Sort by confidence descending
    const facts = Array.from(found.values()).sort((a, b) => b.confidence - a.confidence);

    return {
        facts,
        queries: queryLog.slice(0, 8),
        grounded: facts.length > 0,
        complexity: `O(log n) index + O(n·m) phrase scan, ${facts.length} fact(s) retrieved`,
    };
};
