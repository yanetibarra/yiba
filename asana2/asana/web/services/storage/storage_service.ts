import type Releasable from "luna/web/tsutil/releasable";
export interface StorageService {
    getItem(key: string): string | null | undefined;
    removeItem(key: string): void;
    setItem(key: string, value: string): void;
    addListener(callback: (event: StorageEvent) => void): Releasable;
}
export type { StorageService as default };
