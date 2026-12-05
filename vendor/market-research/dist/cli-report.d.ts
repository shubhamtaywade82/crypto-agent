import type { Candle, Timeframe } from '@nemesis-oss/market-events';
import { type EffectivenessMatrixReport } from './matrix-report.js';
import { type StabilitySummary } from './walk-forward.js';
import type { BinanceKlineMarket } from './kline-market.js';
export declare const DEFAULT_TIMEFRAMES: Timeframe[];
export declare const DEFAULT_HORIZON_CANDLES = 24;
export type ResearchCliOptions = {
    timeframes?: Timeframe[];
    horizonCandles?: number;
    candleCount?: number;
    endTime?: number;
    format?: 'auto' | 'terminal' | 'markdown';
    klineMarket?: BinanceKlineMarket;
};
export declare function formatResearchProvenance(symbol: string, candlesByTimeframe: Readonly<Partial<Record<Timeframe, readonly Candle[]>>>, timeframes: readonly Timeframe[], options: ResearchCliOptions): string;
export declare function shouldFormatTerminal(format?: 'auto' | 'terminal' | 'markdown'): boolean;
export declare function formatMatrixTerminal(report: EffectivenessMatrixReport, timeframes: readonly string[]): string;
export declare function formatStabilityTerminal(stability: readonly StabilitySummary[]): string;
export declare function buildResearchCliReport(symbol: string, candlesByTimeframe: Readonly<Partial<Record<Timeframe, readonly Candle[]>>>, options?: ResearchCliOptions): string;
//# sourceMappingURL=cli-report.d.ts.map