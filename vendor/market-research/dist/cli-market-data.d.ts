import { type BinanceKlineMarket } from './kline-market.js';
import type { Candle, Timeframe } from '@nemesis-oss/market-events';
export declare const DEFAULT_RESEARCH_CANDLE_COUNT = 1000;
export declare const MIN_RESEARCH_CANDLE_COUNT = 320;
export type ResearchMarketDataOptions = {
    readonly endTime?: number;
    readonly candleCount?: number;
    readonly klineMarket?: BinanceKlineMarket;
};
export type ResearchCandleLoader = (symbol: string, timeframe: Timeframe, window: {
    startTime: number;
    endTime: number;
}) => Promise<readonly Candle[]>;
export declare function fetchBinanceCandlesByTimeframe(symbol: string, timeframes: readonly Timeframe[], options?: ResearchMarketDataOptions, loadCandles?: ResearchCandleLoader): Promise<Partial<Record<Timeframe, readonly Candle[]>>>;
export declare function defaultBinanceCandleLoader(symbol: string, timeframe: Timeframe, window: {
    startTime: number;
    endTime: number;
}, market?: BinanceKlineMarket): Promise<readonly Candle[]>;
//# sourceMappingURL=cli-market-data.d.ts.map