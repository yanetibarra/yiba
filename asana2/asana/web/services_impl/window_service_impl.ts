import type { default as WindowService, ReleasableObjectUrl } from "asana/web/services/window/window_service";
import type ErrorNotificationService from "luna/web/error_reporting/error_notification_service";
import type Releasable from "luna/web/tsutil/releasable";
import { StorageService } from "../services/storage/storage_service";

function makeReleasable(): Releasable & { _released: boolean } {
    let released = false;
    return {
        _released: false,
        release() { released = true; this._released = true; },
        isReleased() { return released; },
    };
}

class WindowServiceImpl implements WindowService {
    static createFromGlobals(_errorNotification: ErrorNotificationService): WindowServiceImpl {
        return new WindowServiceImpl();
    }

    addEventListener<K extends keyof WindowEventMap>(
        type: K,
        listener: (ev: WindowEventMap[K]) => void,
        useCapture?: boolean,
    ): Releasable {
        window.addEventListener(type, listener as EventListener, useCapture);
        let released = false;
        return {
            release() {
                if (!released) {
                    window.removeEventListener(type, listener as EventListener, useCapture);
                    released = true;
                }
            },
            isReleased() { return released; },
        };
    }

    removeEventListener<K extends keyof WindowEventMap>(
        type: K,
        listener: (ev: WindowEventMap[K]) => void,
        useCapture?: boolean,
    ): void {
        window.removeEventListener(type, listener as EventListener, useCapture);
    }

    confirm(message: string): boolean {
        return window.confirm(message);
    }

    createObjectURL(obj: object): ReleasableObjectUrl {
        const urlStr = URL.createObjectURL(obj as Blob);
        let released = false;
        return {
            url() { return released ? null : urlStr; },
            release() {
                if (!released) {
                    URL.revokeObjectURL(urlStr);
                    released = true;
                }
            },
            isReleased() { return released; },
        };
    }

    devicePixelRatio(): number {
        return window.devicePixelRatio;
    }

    fetch(input?: Request | string, init?: RequestInit): Promise<Response> {
        return window.fetch(input as RequestInfo, init);
    }

    getComputedStyle(element: Element): CSSStyleDeclaration {
        return window.getComputedStyle(element);
    }

    getSelection(): Selection {
        return window.getSelection()!;
    }

    innerHeight(): number {
        return window.innerHeight;
    }

    innerWidth(): number {
        return window.innerWidth;
    }

    location(): Location {
        return window.location;
    }

    matchMedia(mediaQueryString: string): MediaQueryList {
        return window.matchMedia(mediaQueryString);
    }

    navigator(): Navigator {
        return window.navigator;
    }

    openNewWindow(url: string): Window | null {
        return window.open(url);
    }

    openWindow(url: string, target: string, features: string): void {
        window.open(url, target, features);
    }

    print(): void {
        window.print();
    }

    requestAnimationFrame(callback: (timestamp: number) => unknown): Releasable {
        const handle = window.requestAnimationFrame(callback);
        let released = false;
        return {
            release() {
                if (!released) {
                    window.cancelAnimationFrame(handle);
                    released = true;
                }
            },
            isReleased() { return released; },
        };
    }

    windowObject(): Window {
        return window;
    }

    localStorage(): Storage {
        return window.localStorage;
    }
    
    sessionStorage(): StorageService {
        return {
            getItem(key: string): string | null | undefined {
                return window.sessionStorage.getItem(key);
            },
            removeItem(key: string): void {
                window.sessionStorage.removeItem(key);
            },
            setItem(key: string, value: string): void {
                window.sessionStorage.setItem(key, value);
            },
            addListener(callback: (event: StorageEvent) => void): Releasable {
                return makeReleasable();
            },
        };
    }
}

export { WindowServiceImpl };
