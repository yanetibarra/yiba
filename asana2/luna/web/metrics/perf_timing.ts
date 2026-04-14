interface PerfTiming {
    now(): DOMHighResTimeStamp;
    mark(markName: string, markOptions?: PerformanceMarkOptions): void;
    measure(measureName: string, startOrMeasureOptions?: string | PerformanceMeasureOptions, endMark?: string): void;
}
export type { PerfTiming as default };
