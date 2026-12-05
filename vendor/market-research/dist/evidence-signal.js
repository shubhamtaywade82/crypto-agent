export function findResearchResultByEventType(results, eventType) {
    return results.find(r => r.sample.eventType === eventType);
}
export function isWalkForwardStableForComponent(stability, component) {
    const row = stability.find(s => s.component.toLowerCase() === component.toLowerCase());
    if (!row)
        return null;
    return row.isStable;
}
const BLOCKED = new Set([
    'confounded',
    'insufficient_sample',
    'descriptive_only',
]);
const ALLOWED = new Set([
    'robust',
    'exploratory',
    'oos_supported',
    'train_supported',
]);
export function computeMayConsiderSetup(result, options = {}) {
    const status = result.evidenceStatus ?? 'descriptive_only';
    if (BLOCKED.has(status))
        return false;
    if (!ALLOWED.has(status))
        return false;
    if (result.effect.uplift <= 0)
        return false;
    if (options.requireFdr && !result.dependence.isFdrSignificant)
        return false;
    if (options.requireWalkForwardStable && options.walkForwardStable === false)
        return false;
    return true;
}
export function buildFvgEvidenceSignal(fvg, options = {}) {
    const wfStable = options.walkForwardStable ?? null;
    return {
        kind: 'fvg_evidence',
        readOnly: true,
        symbol: fvg.population.symbol,
        timeframe: fvg.population.timeframe,
        klineMarket: options.klineMarket ?? 'usdm_futures',
        evidenceStatus: fvg.evidenceStatus ?? 'descriptive_only',
        mayConsiderSetup: computeMayConsiderSetup(fvg, {
            walkForwardStable: wfStable,
            requireWalkForwardStable: options.requireWalkForwardStable ?? false,
        }),
        reachRate2R: fvg.descriptive.reachRates.r2,
        matchedControlRate2R: fvg.controls.matchedHitRateR2,
        upliftVsControls: fvg.effect.uplift,
        pValueEstimate: fvg.dependence.pValueEstimate,
        isFdrSignificant: fvg.dependence.isFdrSignificant ?? false,
        sampleSize: fvg.sample.sampleSize,
        walkForwardStable: wfStable,
        agentRunStatus: options.agentRunStatus ?? null,
        agentReportExcerpt: options.agentReport
            ? options.agentReport.slice(0, 500)
            : null,
    };
}
//# sourceMappingURL=evidence-signal.js.map