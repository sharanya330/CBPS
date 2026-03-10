// CBPS-1 — Layer 1: Hierarchical SSM Encoder (O(n) complexity)
// Implements the Mamba-style recurrence: h_t = (I + Δ·A)·h_{t-1} + Δ·B·x_t
window.ssmEncode = function (text) {
    const raw = text.toLowerCase().replace(/[^\w\s]/g, ' ');
    const tokens = raw.split(/\s+/).filter(t => t.length > 0);
    const n = tokens.length;
    const D = 16; // hidden state dimension

    // Stable diagonal A matrix (negative eigenvalues → stable dynamics)
    const A = Array.from({ length: D }, (_, i) => -0.08 * (i + 1));
    // Input projection B
    const B = Array.from({ length: D }, (_, i) => 0.6 / Math.sqrt(i + 1));
    // Discretization step (learnable in real SSMs, fixed here)
    const dt = 0.1;

    let h = new Array(D).fill(0.0);
    const ops = [];
    const stateNorms = [];

    for (let i = 0; i < n; i++) {
        const token = tokens[i];
        // Token embedding: character-weighted sum (simple but deterministic)
        const x_t = token.split('').reduce((acc, ch, j) => {
            return acc + (ch.charCodeAt(0) - 96) * Math.pow(0.88, j);
        }, 0) / (token.length * 10);

        // SSM recurrence: h_t = (I + dt·A)⊙h_{t-1} + dt·B·x_t
        h = h.map((h_i, j) => {
            const disc_A = 1 + dt * A[j];  // discretized A (element-wise)
            return disc_A * h_i + dt * B[j] * x_t;
        });

        const norm = Math.sqrt(h.reduce((s, v) => s + v * v, 0));
        stateNorms.push(norm);
        ops.push(`t=${i.toString().padStart(2)} tok="${token.padEnd(12)}" x=${x_t.toFixed(4)} ‖h‖=${norm.toFixed(5)}`);
    }

    const finalNorm = stateNorms[stateNorms.length - 1] || 0;
    const normSeries = stateNorms.map(v => v.toFixed(4));

    return {
        tokens,
        n,
        state: h,
        finalNorm: finalNorm.toFixed(5),
        complexity: `O(n) = O(${n})`,
        encoding: h.map(v => v.toFixed(5)),
        log: ops.slice(-5),         // last 5 state updates
        stateNormSeries: normSeries, // for plotting
        opsCount: n,
        dimensions: D,
        vsTransformer: `Transformer: O(n²·d) = O(${n * n}·d). SSM: O(n·d) = O(${n}·d). ${n > 1 ? n + '× faster.' : 'Equal at n=1.'}`,
    };
};
