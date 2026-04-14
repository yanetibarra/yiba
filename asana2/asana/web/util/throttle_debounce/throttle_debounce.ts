import type ChronometerService from "asana/web/services/chronometer/chronometer_service";
import type DocumentService from "asana/web/services/document_service/document_service";
import type WindowService from "asana/web/services/window/window_service";
import type Releasable from "luna/web/tsutil/releasable";
import ReleasableImpl from "luna/web/tsutil/releasable_impl";
interface Services {
    document: DocumentService;
    window: WindowService;
}
export function rafThrottle(callback: () => void, services: Services, forceOnPageNotVisible?: boolean): RateLimitedFunctionHandle<() => Promise<void>>;
export function rafThrottle<T1>(callback: (a1: T1) => void, services: Services, forceOnPageNotVisible?: boolean): RateLimitedFunctionHandle<(a1: T1) => Promise<void>>;
export function rafThrottle<T1, T2>(callback: (a1: T1, a2: T2) => void, services: Services, forceOnPageNotVisible?: boolean): RateLimitedFunctionHandle<(a1: T1, a2: T2) => Promise<void>>;
export function rafThrottle(callback: any, services: Services, forceOnPageNotVisible?: boolean): RateLimitedFunctionHandle<Function> {
    let rafReleasable: Releasable | null = null;
    let visibilityReleasable: Releasable | null = null;
    let promise: Promise<void> | null = null;
    let lastCallbackArguments: any[] | null = null;
    const maybeRelease = () => {
        if (rafReleasable) {
            rafReleasable.release();
            rafReleasable = null;
        }
        if (visibilityReleasable) {
            visibilityReleasable.release();
            visibilityReleasable = null;
        }
        promise = null;
        lastCallbackArguments = null;
    };
    const invoke = (...args: any[]) => {
        lastCallbackArguments = args;
        if (!promise) {
            promise = new Promise<void>(resolve => {
                rafReleasable = services.window.requestAnimationFrame(() => resolve());
                visibilityReleasable = services.document.addEventListener("visibilitychange", () => {
                    if (forceOnPageNotVisible &&
                        services.document.visibilityState() !== "visible") {
                        resolve();
                    }
                });
                if (forceOnPageNotVisible && services.document.visibilityState() !== "visible") {
                    resolve();
                }
            }).then(() => {
                const argsToUse = lastCallbackArguments!;
                const isActive = !!promise;
                maybeRelease();
                if (isActive) {
                    callback(...argsToUse);
                }
            });
        }
        return promise!;
    };
    return new RateLimitedFunctionHandle({
        invoke,
        reset: maybeRelease,
        release: maybeRelease,
    });
}
export function throttle(callback: () => void, delay: number, chronometerService: ChronometerService): RateLimitedFunctionHandle<() => void>;
export function throttle<T1>(callback: (a1: T1) => void, delay: number, chronometerService: ChronometerService): RateLimitedFunctionHandle<(a1: T1) => void>;
export function throttle<T1, T2>(callback: (a1: T1, a2: T2) => void, delay: number, chronometerService: ChronometerService): RateLimitedFunctionHandle<(a1: T1, a2: T2) => void>;
export function throttle(callback: any, delay: number, chronometerService: ChronometerService): RateLimitedFunctionHandle<Function> {
    let timer: Releasable | null = null;
    let callbackArguments: any[] = [];
    const scheduleCallbackIfNotScheduled = (...args: any[]) => {
        callbackArguments = args;
        if (!timer) {
            timer = chronometerService.timeout(() => {
                callback(...callbackArguments);
                timer = null;
            }, delay);
        }
    };
    const maybeRelease = () => {
        if (timer && !timer.isReleased()) {
            timer.release();
        }
        timer = null;
    };
    return new RateLimitedFunctionHandle({
        invoke: scheduleCallbackIfNotScheduled,
        reset: maybeRelease,
        release: maybeRelease,
    });
}
export function eagerThrottle(callback: () => void, delay: number, chronometerService: ChronometerService, options?: {
    trailing: boolean;
}): RateLimitedFunctionHandle<() => void>;
export function eagerThrottle<T1>(callback: (a1: T1) => void, delay: number, chronometerService: ChronometerService, options?: {
    trailing: boolean;
}): RateLimitedFunctionHandle<(a1: T1) => void>;
export function eagerThrottle<T1, T2>(callback: (a1: T1, a2: T2) => void, delay: number, chronometerService: ChronometerService, options?: {
    trailing: boolean;
}): RateLimitedFunctionHandle<(a1: T1, a2: T2) => void>;
export function eagerThrottle(callback: any, delay: number, chronometerService: ChronometerService, options = { trailing: true }): RateLimitedFunctionHandle<Function> {
    let executionBlockedTimeout: Releasable | null = null;
    let lastCallbackArguments: any[] | null = null;
    const execute = () => {
        if (lastCallbackArguments !== null) {
            const args = lastCallbackArguments;
            lastCallbackArguments = null;
            executionBlockedTimeout = chronometerService.timeout(options.trailing
                ? execute
                : () => {
                    executionBlockedTimeout = null;
                }, delay);
            callback(...args);
        }
        else {
            executionBlockedTimeout = null;
        }
    };
    const invokeIfNotBlockedByThrottle = (...args: any[]) => {
        lastCallbackArguments = args;
        if (!executionBlockedTimeout) {
            execute();
        }
    };
    const maybeRelease = () => {
        if (executionBlockedTimeout && !executionBlockedTimeout.isReleased()) {
            executionBlockedTimeout.release();
        }
        executionBlockedTimeout = null;
        lastCallbackArguments = null;
    };
    return new RateLimitedFunctionHandle({
        invoke: invokeIfNotBlockedByThrottle,
        reset: maybeRelease,
        release: maybeRelease,
    });
}
export function debounce(callback: () => void, delay: number, chronometerService: ChronometerService): RateLimitedFunctionHandle<() => void>;
export function debounce<T1>(callback: (a1: T1) => void, delay: number, chronometerService: ChronometerService): RateLimitedFunctionHandle<(a1: T1) => void>;
export function debounce<T1, T2>(callback: (a1: T1, a2: T2) => void, delay: number, chronometerService: ChronometerService): RateLimitedFunctionHandle<(a1: T1, a2: T2) => void>;
export function debounce(callback: any, delay: number, chronometerService: ChronometerService): RateLimitedFunctionHandle<Function> {
    let timer: Releasable | null = null;
    const resetScheduledCallback = (...args: any[]) => {
        maybeRelease();
        timer = chronometerService.timeout(() => {
            callback(...args);
            timer = null;
        }, delay);
    };
    const maybeRelease = () => {
        if (timer && !timer.isReleased()) {
            timer.release();
        }
        timer = null;
    };
    return new RateLimitedFunctionHandle({
        invoke: resetScheduledCallback,
        reset: maybeRelease,
        release: maybeRelease,
    });
}
export class RateLimitedFunctionHandle<F extends Function> extends ReleasableImpl {
    readonly invoke: F;
    readonly reset: () => void;
    constructor({ invoke, reset, release }: {
        invoke: F;
        reset: () => void;
        release: () => void;
    }) {
        super(release);
        this.invoke = invoke;
        this.reset = reset;
    }
}
