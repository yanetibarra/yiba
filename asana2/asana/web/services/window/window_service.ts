import type { StorageService } from "asana/web/services/storage/storage_service";
import type Releasable from "luna/web/tsutil/releasable";
export interface ReleasableObjectUrl extends Releasable {
    url: () => string | null;
}
export interface WindowEventListener<K extends keyof WindowEventMap> {
    (ev: WindowEventMap[K]): void;
}
interface WindowService {
    addEventListener<K extends keyof WindowEventMap>(type: K, listener: WindowEventListener<K>, useCapture?: boolean): Releasable;
    removeEventListener<K extends keyof WindowEventMap>(type: K, listener: WindowEventListener<K>, useCapture?: boolean): void;
    confirm(message: string): boolean;
    createObjectURL(obj: object): ReleasableObjectUrl;
    devicePixelRatio(): number;
    fetch(input?: Request | string, init?: RequestInit): Promise<Response>;
    getComputedStyle(element: Element): CSSStyleDeclaration;
    getSelection(): Selection;
    innerHeight(): number;
    innerWidth(): number;
    location(): Location;
    matchMedia(mediaQueryString: string): MediaQueryList;
    navigator(): Navigator;
    openNewWindow(url: string): Window | null;
    openWindow(url: string, target: string, features: string): void;
    print(): void;
    requestAnimationFrame(callback: (timestamp: number) => any): Releasable;
    windowObject(): Window;
    localStorage(): Storage;
    sessionStorage(): StorageService;
}
export type { WindowService as default };
