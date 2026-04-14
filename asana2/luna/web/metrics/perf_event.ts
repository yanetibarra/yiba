import type { MemoryInfo, NetworkInfo, PressureState, StorageInfo, } from "luna/web/metrics/browser_perf_metadata";
export interface PerfEvent {
    action: string;
    durationMs: number;
    timestampMs: number;
    sessionId?: string;
    startTime: number;
    duringPageLoad?: boolean;
    isBeforeFirstUserActionEvent?: boolean;
    startTimeMs?: number;
    visibilityStateAtStart?: string;
    wasDisconnectedAtStart?: boolean;
}
interface PerfEventBrowserMetadata {
    compute: {
        cpuPressureState: PressureState | undefined;
        hardwareConcurrency: number | undefined;
    };
    memory: MemoryInfo | undefined;
    network: NetworkInfo | undefined;
    storage: StorageInfo | undefined;
}
export interface PerfEventWithContext extends PerfEvent {
    browserMetadata: PerfEventBrowserMetadata;
    timeOrigin: number;
    userAgent: string;
    visibilityState: string;
    wasVisibilityStateHidden?: boolean;
    wasDisconnected?: boolean;
}
