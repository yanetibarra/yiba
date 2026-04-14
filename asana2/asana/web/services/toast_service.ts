import type * as React from "react";
export type LifespanPersistent = {
    type: "persistent";
};
export type LifespanMs = {
    type: "ms";
    duration: number;
};
export type Lifespan = LifespanPersistent | LifespanMs;
export const persistent: LifespanPersistent = {
    type: "persistent",
};
export const fromMs: (duration: number) => LifespanMs = duration => ({
    type: "ms",
    duration,
});
export const DEFAULT_LIFESPAN_MS = 10000;
export const defaultLifespan: Lifespan = fromMs(DEFAULT_LIFESPAN_MS);
export interface InjectedProps {
    onHide: () => void;
}
export type ToastGroups = "automation" | "delayedAutomation" | "trialCallout";
export interface ToastArgs {
    renderToast: (injectedProps: InjectedProps) => React.ReactElement<{}>;
    lifespan?: Lifespan;
    toastId?: string;
    group?: ToastGroups;
}
interface ToastService {
    showToast({ renderToast, lifespan, toastId, group }: ToastArgs): void;
    dismissToastWithCustomId(toastId: string, group?: ToastArgs["group"]): boolean;
    setContentTimingMultiple(contentTimingMultiple: number): void;
    setLeftOffsetPx(leftOffsetPx: number): void;
}
export type { ToastService as default };
