import type { PerfEvent } from "luna/web/metrics/perf_event";
import type { Schema } from "tools/axiom_schemas/lunadb_client_perf_logs_schema";
export interface Metadata {
    eventId?: string;
    samplingRatio?: number;
    [key: string]: any;
}
export interface PerfLogger {
    logPerfEvent(action: string, durationMs: number, metadata?: Schema): void;
    startPerfEvent(action: string, metadata?: Metadata): void;
    endPerfEvent(action: string, metadata?: Metadata, onPerfEventEnd?: (perfEvent: PerfEvent) => void): void;
    addMetadataToPerfEvent(action: string, metadata: Metadata): void;
    cancelPerfEvent(action: string, metadata?: Metadata): void;
    hasOpenPerfEvent(action: string, metadata?: Metadata): boolean;
}
export type { PerfLogger as default };
