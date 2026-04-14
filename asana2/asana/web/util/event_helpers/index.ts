import type * as React from "react";
export enum KeyCode {
    Backspace = 8,
    Tab = 9,
    Enter = 13,
    Shift = 16,
    Escape = 27,
    Spacebar = 32,
    PageUp = 33,
    PageDown = 34,
    End = 35,
    Home = 36,
    ArrowLeft = 37,
    ArrowUp = 38,
    ArrowRight = 39,
    ArrowDown = 40,
    Zero = 48,
    One,
    Two,
    Three,
    Four,
    Five,
    Six,
    Seven,
    Eight,
    Nine,
    A = 65,
    B,
    C,
    D,
    E,
    F,
    G,
    H,
    I,
    J,
    K,
    L,
    M,
    N,
    O,
    P,
    Q,
    R,
    S,
    T,
    U,
    V,
    W,
    X,
    Y,
    Z,
    OUmlaut = 186,
    Semicolon = 186,
    Comma = 188,
    Period = 190,
    Slash = 191,
    OpenBracket = 219,
    CloseBracket = 221,
    Minus = 189,
    Equals = 187
}
const cursorMovingKeys: Record<string, boolean> = {
    [KeyCode.ArrowLeft]: true,
    [KeyCode.ArrowRight]: true,
    [KeyCode.ArrowUp]: true,
    [KeyCode.ArrowDown]: true,
    [KeyCode.PageUp]: true,
    [KeyCode.PageDown]: true,
    [KeyCode.Home]: true,
    [KeyCode.End]: true,
};
export function isCursorMovingKey(keyCode: KeyCode): boolean {
    return !!cursorMovingKeys[keyCode];
}
export const keyCodeForKeyboardEvent = (event: KeyboardEvent | React.KeyboardEvent): number => {
    if (event.keyCode) {
        return event.keyCode;
    }
    if (isReactKeyboardEvent(event)) {
        return (event.nativeEvent as any).asana_code;
    }
    return (event as any).asana_code;
};
function isReactKeyboardEvent(event: KeyboardEvent | React.KeyboardEvent): event is React.KeyboardEvent {
    return (event as React.KeyboardEvent).nativeEvent !== undefined;
}
export type Event_metaOrCtrl = {
    metaKey: boolean;
    ctrlKey: boolean;
    altKey: boolean;
};
export function metaOrCtrl(event: Event_metaOrCtrl, host: {
    isMac(): boolean;
}): boolean {
    return host.isMac() ? event.metaKey : event.ctrlKey && !event.altKey;
}
export function shortcutNameForConfig(config: {
    keyCode: KeyCode;
    tabKey?: boolean;
    shiftKey?: boolean;
    metaOrCtrlKey?: boolean;
}): string {
    const parts: string[] = [];
    if (config.tabKey) {
        parts.push("Tab");
    }
    if (config.metaOrCtrlKey) {
        parts.push("MetaOrCtrl");
    }
    if (config.shiftKey) {
        parts.push("Shift");
    }
    parts.push(KeyCode[config.keyCode]!);
    return parts.join("+");
}
export function shortcutNameForEvent(event: React.KeyboardEvent, isTabKeyDown: boolean, host: {
    isMac(): boolean;
}): string {
    return shortcutNameForConfig({
        keyCode: keyCodeForKeyboardEvent(event),
        tabKey: isTabKeyDown,
        shiftKey: event.shiftKey,
        metaOrCtrlKey: metaOrCtrl(event, host),
    });
}
export function isKeyboardEvent(event: React.SyntheticEvent): event is React.KeyboardEvent {
    return (event as React.KeyboardEvent).keyCode !== undefined;
}
