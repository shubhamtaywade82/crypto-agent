import { createResearchBinanceAdapter, resolveResearchKlineMarket, } from './kline-market.js';
import { timeframeToMs } from './multi-timeframe.js';
export const DEFAULT_RESEARCH_CANDLE_COUNT = 1000;
export const MIN_RESEARCH_CANDLE_COUNT = 320;
function historyWindow(timeframe, candleCount, endTime) {
    const spanMs = timeframeToMs(timeframe) * candleCount;
    return { startTime: endTime - spanMs, endTime };
}
export async function fetchBinanceCandlesByTimeframe(symbol, timeframes, options = {}, loadCandles = defaultBinanceCandleLoader) {
    const endTime = options.endTime ?? Date.now();
    const candleCount = options.candleCount ?? DEFAULT_RESEARCH_CANDLE_COUNT;
    const market = options.klineMarket ?? resolveResearchKlineMarket();
    if (candleCount < MIN_RESEARCH_CANDLE_COUNT) {
        throw new Error(`--lookback must be at least ${MIN_RESEARCH_CANDLE_COUNT} candles (got ${candleCount})`);
    }
    const byTimeframe = {};
    for (const timeframe of timeframes) {
        const window = historyWindow(timeframe, candleCount, endTime);
        const candles = loadCandles === defaultBinanceCandleLoader
            ? await defaultBinanceCandleLoader(symbol, timeframe, window, market)
            : await loadCandles(symbol, timeframe, window);
        if (candles.length < MIN_RESEARCH_CANDLE_COUNT) {
            throw new Error(`Insufficient ${timeframe} Binance data for ${symbol}: ${candles.length} candles (need ${MIN_RESEARCH_CANDLE_COUNT}+)`);
        }
        byTimeframe[timeframe] = candles;
    }
    return byTimeframe;
}
export async function defaultBinanceCandleLoader(symbol, timeframe, window, market = resolveResearchKlineMarket()) {
    const adapter = createResearchBinanceAdapter(market);
    return adapter.fetchKlines({
        symbol,
        timeframe,
        startTime: window.startTime,
        endTime: window.endTime
    });
}
//# sourceMappingURL=cli-market-data.js.map