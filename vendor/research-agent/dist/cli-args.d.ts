import type { Timeframe } from '@nemesis-oss/market-events';
export declare const DEFAULT_RESEARCH_QUESTION = "Does bullish FVG continuation on this dataset provide a statistically significant +2R edge over matched controls after FDR correction, and does walk-forward validation show stable out-of-sample performance?";
export interface ResearchCliArgs {
    readonly question: string;
    readonly symbol: string;
    readonly timeframe: Timeframe;
    readonly days: number;
    readonly datasetPath?: string | undefined;
    readonly htfTimeframes: readonly Timeframe[];
    readonly ollamaBaseUrl?: string | undefined;
    readonly model?: string | undefined;
    readonly skipPreflight: boolean;
    readonly checkOnly: boolean;
    readonly klineMarket: import('@nemesis-oss/market-research').BinanceKlineMarket;
}
export declare function parseResearchAgentCliArgs(args: readonly string[]): ResearchCliArgs;
export declare function formatResearchCliHelp(): string;
//# sourceMappingURL=cli-args.d.ts.map