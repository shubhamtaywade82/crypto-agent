import type { EvidenceStatus, ResearchResult } from './types.js';
import type { StabilitySummary } from './walk-forward.js';
export type AgentRunStatus = 'ACHIEVED' | 'PARTIAL' | 'CEDED' | 'FAILED';
/**
 * Read-only deterministic gate payload for execution layers (crypto-agent kernel).
 * Numbers come only from {@link ResearchResult}; agent prose is never used for gating.
 */
export interface FvgEvidenceTradingSignal {
    readonly kind: 'fvg_evidence';
    readonly readOnly: true;
    readonly symbol: string;
    readonly timeframe: string;
    readonly klineMarket: 'spot' | 'usdm_futures';
    readonly evidenceStatus: EvidenceStatus;
    readonly mayConsiderSetup: boolean;
    readonly reachRate2R: number;
    readonly matchedControlRate2R: number;
    readonly upliftVsControls: number;
    readonly pValueEstimate: number;
    readonly isFdrSignificant: boolean;
    readonly sampleSize: number;
    readonly walkForwardStable: boolean | null;
    readonly agentRunStatus: AgentRunStatus | null;
    readonly agentReportExcerpt: string | null;
}
export declare function findResearchResultByEventType(results: readonly ResearchResult[], eventType: string): ResearchResult | undefined;
export declare function isWalkForwardStableForComponent(stability: readonly StabilitySummary[], component: string): boolean | null;
export declare function computeMayConsiderSetup(result: ResearchResult, options?: {
    walkForwardStable?: boolean | null;
    requireWalkForwardStable?: boolean;
    requireFdr?: boolean;
}): boolean;
export declare function buildFvgEvidenceSignal(fvg: ResearchResult, options?: {
    klineMarket?: 'spot' | 'usdm_futures';
    walkForwardStable?: boolean | null;
    requireWalkForwardStable?: boolean;
    agentRunStatus?: AgentRunStatus | null;
    agentReport?: string | null;
}): FvgEvidenceTradingSignal;
//# sourceMappingURL=evidence-signal.d.ts.map