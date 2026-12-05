import { type BinanceKlineMarket } from '@nemesis-oss/market-data';
import type { ExchangeAdapter } from '@nemesis-oss/market-data';
export type { BinanceKlineMarket };
/** Default for live perp research (align REST history with futures WS). */
export declare const DEFAULT_RESEARCH_KLINE_MARKET: BinanceKlineMarket;
export declare function resolveResearchKlineMarket(raw?: string): BinanceKlineMarket;
export declare function createResearchBinanceAdapter(market?: BinanceKlineMarket): ExchangeAdapter;
export declare function datasetCacheFilename(symbol: string, timeframe: string, market: BinanceKlineMarket): string;
//# sourceMappingURL=kline-market.d.ts.map