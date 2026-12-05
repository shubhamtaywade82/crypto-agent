import type { Candle, Timeframe } from '@nemesis-oss/market-events';
import { type BinanceKlineMarket } from './kline-market.js';
export interface LiveStudyFromCandlesOptions {
    readonly symbol: string;
    readonly timeframe: Timeframe;
    readonly horizonCandles?: number | undefined;
    readonly datasetPath?: string | undefined;
    readonly format?: 'auto' | 'terminal' | 'markdown' | undefined;
    readonly klineMarket?: BinanceKlineMarket | undefined;
}
export interface LiveStudyOptions extends LiveStudyFromCandlesOptions {
    readonly days?: number | undefined;
    readonly dataDir?: string | undefined;
    readonly useCache?: boolean | undefined;
}
/**
 * Format a full markdown report from an in-memory candle series (no network).
 */
export declare function runLiveStudyFromCandles(candles: readonly Candle[], options: LiveStudyFromCandlesOptions): string;
/**
 * Fetch (or load cached) BTC/alt candles from Binance, persist JSON, run study + walk-forward.
 */
export declare function runLiveMarketStudy(options?: LiveStudyOptions): Promise<string>;
//# sourceMappingURL=live-study.d.ts.map