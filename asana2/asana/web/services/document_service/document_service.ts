import type Releasable from "luna/web/tsutil/releasable";
interface DocumentService {
    activeElement(): Element | null;
    addEventListener<K extends keyof DocumentEventMap>(type: K, listener: (ev: DocumentEventMap[K]) => void, useCapture?: boolean): Releasable;
    addEventListenerToElement<K extends keyof HTMLElementEventMap>(type: K, listener: (ev: HTMLElementEventMap[K]) => void, element: HTMLElement, useCapture?: boolean): Releasable;
    body(): HTMLElement;
    head(): HTMLElement;
    createElement(type: string): HTMLElement;
    createRange(): Range;
    execCommand(command: string): boolean;
    getElementById(elementId: string): HTMLElement | null;
    getElementsByTagName(qualifiedName: string): HTMLCollectionOf<Element>;
    hasFocus(): boolean;
    setTitle(title: string): void;
    isCookieSet(name: string): boolean;
    setCookie(name: string, value: string, options?: {
        maxAgeInSeconds?: number;
        sameSite?: "None" | "Lax" | "Strict";
        secure?: boolean;
        domain?: string;
        path?: string;
    }): void;
    deleteCookie(name: string, options?: {
        domain?: string;
        path?: string;
    }): void;
    visibilityState(): DocumentVisibilityState;
    onVisibleOrFocused(func: () => void): void;
}
export type { DocumentService as default };
