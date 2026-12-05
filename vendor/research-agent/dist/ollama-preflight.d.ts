export interface OllamaPreflightOptions {
    readonly baseUrl?: string | undefined;
    readonly model?: string | undefined;
}
export interface OllamaPreflightResult {
    readonly baseUrl: string;
    readonly model: string;
    readonly modelAvailable: boolean;
    readonly availableModels: readonly string[];
}
/**
 * Verify Ollama is reachable and report whether the requested model tag exists locally.
 */
export declare function checkOllamaReady(options?: OllamaPreflightOptions): Promise<OllamaPreflightResult>;
//# sourceMappingURL=ollama-preflight.d.ts.map