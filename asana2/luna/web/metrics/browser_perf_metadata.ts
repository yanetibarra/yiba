export interface MemoryInfo {
    jsHeapSizeLimitMb: number;
    totalJsHeapSizeMb: number;
    usedJsHeapSizeMb: number;
}
export interface NetworkInfo {
    downlink: number;
    effectiveType: string;
    rtt: number;
    saveData: boolean;
}
export interface StorageInfo {
    cacheUsageMb: number | null;
    indexedDbUsageMb: number | null;
    serviceWorkerUsageMb: number | null;
    quotaMb: number | null;
    usageMb: number | null;
}
interface Memory {
    jsHeapSizeLimit: number;
    totalJSHeapSize: number;
    usedJSHeapSize: number;
}
type StorageEstimate = globalThis.StorageEstimate & {
    usageDetails?: {
        caches?: number;
        indexedDB?: number;
        serviceWorkerRegistrations?: number;
    };
};
interface IPressureObserver {
    observe: (type: "cpu" | "thermals", options: {
        sampleInterval: number;
    }) => Promise<void>;
    disconnect: () => void;
}
export type PressureState = "nominal" | "fair" | "serious" | "critical";
export interface PressureRecord {
    source: "cpu" | "thermals";
    state: PressureState;
    time: DOMHighResTimeStamp;
}
const BYTES_IN_MB = 1024 * 1024;
const STORAGE_WAIT_TIME_MS = 100;
function getMemory(): Memory | undefined {
    const memory: Memory | undefined = (window?.performance as any)?.memory;
    return memory;
}
function getTimeoutPromise(timeoutMs: number): Promise<undefined> {
    return new Promise(resolve => window.setTimeout(() => resolve(undefined), timeoutMs));
}
function bytesToMb(bytes: number | undefined): number | null {
    return bytes !== undefined ? bytes / BYTES_IN_MB : null;
}
export function getNetworkInformation(): NetworkInfo | undefined {
    const connection = (navigator as any).connection;
    if (!connection) {
        return undefined;
    }
    return {
        downlink: connection.downlink,
        effectiveType: connection.effectiveType,
        rtt: connection.rtt,
        saveData: connection.saveData,
    };
}
export function getMemoryInfo(): MemoryInfo | undefined {
    const memory = getMemory();
    if (!memory) {
        return undefined;
    }
    return {
        jsHeapSizeLimitMb: memory.jsHeapSizeLimit / BYTES_IN_MB,
        totalJsHeapSizeMb: memory.totalJSHeapSize / BYTES_IN_MB,
        usedJsHeapSizeMb: memory.usedJSHeapSize / BYTES_IN_MB,
    };
}
export async function getStorageInfo(): Promise<StorageInfo | undefined> {
    const storage = navigator.storage;
    if (!storage) {
        return undefined;
    }
    let estimatePromise: Promise<StorageEstimate> | undefined = undefined;
    try {
        estimatePromise = storage.estimate();
    }
    catch (_e) { }
    const estimate = await Promise.race([
        estimatePromise,
        getTimeoutPromise(STORAGE_WAIT_TIME_MS),
    ]).catch(() => undefined);
    if (!estimate) {
        return undefined;
    }
    const { usageDetails } = estimate;
    return {
        quotaMb: bytesToMb(estimate.quota),
        usageMb: bytesToMb(estimate.usage),
        cacheUsageMb: bytesToMb(usageDetails?.caches),
        indexedDbUsageMb: bytesToMb(usageDetails?.indexedDB),
        serviceWorkerUsageMb: bytesToMb(usageDetails?.serviceWorkerRegistrations),
    };
}
export function observeCpuPressure(callback: (records: PressureRecord[]) => void): (() => void) | undefined {
    const { PressureObserver } = window as any;
    if (!PressureObserver) {
        return undefined;
    }
    let observer: IPressureObserver | undefined;
    try {
        observer = new PressureObserver(callback) as IPressureObserver;
        observer.observe("cpu", { sampleInterval: 1000 }).catch(() => { });
    }
    catch (_error) {
        observer = undefined;
    }
    return observer ? () => observer.disconnect() : undefined;
}
