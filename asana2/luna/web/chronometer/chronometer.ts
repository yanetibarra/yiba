import type Releasable from "luna/web/tsutil/releasable";
interface Chronometer {
    now(): number;
    dateNow(): number;
    timeout(callback: () => any, duration: number, name?: string): Releasable;
    interval(callback: () => any, interval: number, name?: string): Releasable;
}
export type { Chronometer as default };
