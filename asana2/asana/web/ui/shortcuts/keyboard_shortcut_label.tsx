import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type BrowserHostService from "asana/web/services/browser_host/browser_host_service";
import type LocalizationService from "asana/web/services/localization/localization_service";
import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import * as LocalizationHelpers from "asana/web/util/localization_helpers/localization_helpers";
import * as Maybe from "luna/web/tsutil/maybe";
import React from "react";
export type KeyboardShortcutLabelSize = "small" | "normal" | "large";
export type KeyboardShortcutLabelTheme = "light" | "dark";
export type KeyboardShortcutLabelSpecialKeysMap = Record<string, {
    label: (browserHost: BrowserHostService) => string;
    screenReaderText: (localization: LocalizationService, browserHost: BrowserHostService) => string;
}>;
export interface KeyboardShortcutLabelProps {
    className?: string;
    size?: KeyboardShortcutLabelSize;
    theme?: KeyboardShortcutLabelTheme;
    services: UiServiceSet;
    hasMetaOrCtrlKey?: boolean;
    hasOnlyCtrlKey?: boolean;
    hasShiftKey?: boolean;
    hasTabKey?: boolean;
    shortcutKey?: KeyboardShortcutLabelShortcutKey | KeyboardShortcutLabelShortcutKey[];
}
const specialKeysMap = {
    ArrowDown: {
        label: () => "↓",
        screenReaderText: localization => localization.tx("Down Arrow"),
    },
    ArrowLeft: {
        label: () => "←",
        screenReaderText: localization => localization.tx("Left Arrow"),
    },
    ArrowRight: {
        label: () => "→",
        screenReaderText: localization => localization.tx("Right Arrow"),
    },
    ArrowUp: {
        label: () => "↑",
        screenReaderText: localization => localization.tx("Up Arrow"),
    },
    Click: {
        label: () => "Click",
        screenReaderText: localization => localization.tx("Click [noun]"),
    },
    CloseBracket: {
        label: () => "]",
        screenReaderText: localization => localization.tx("Closed Bracket"),
    },
    Comma: {
        label: () => ",",
        screenReaderText: localization => localization.tx("Comma [noun]"),
    },
    Delete: {
        label: browserHost => (browserHost.isMac() ? "Del" : "Bksp"),
        screenReaderText: (localization, browserHost) => {
            return browserHost.isMac()
                ? localization.tx("Delete [noun]")
                : localization.tx("Backspace [noun]");
        },
    },
    Enter: {
        label: browserHost => (browserHost.isMac() ? "↵ Return" : "↵ Enter"),
        screenReaderText: (localization, browserHost) => browserHost.isMac()
            ? localization.tx("Return [noun]")
            : localization.tx("Enter [noun]"),
    },
    Alt: {
        label: browserHost => (browserHost.isMac() ? "⌥ Option" : "Alt"),
        screenReaderText: (localization, browserHost) => browserHost.isMac() ? localization.tx("Option [noun]") : localization.tx("Alt [noun]"),
    },
    Escape: {
        label: () => "Esc",
        screenReaderText: localization => localization.tx("Escape [noun]"),
    },
    ForwardSlash: {
        label: () => "/",
        screenReaderText: localization => localization.tx("Forward Slash"),
    },
    MultipleNumbers: {
        label: () => "1...9",
        screenReaderText: localization => localization.tx("Any Number"),
    },
    OpenBracket: {
        label: () => "[",
        screenReaderText: localization => localization.tx("Open Bracket"),
    },
    PageUp: {
        label: () => "PgUp",
        screenReaderText: localization => localization.tx("Page Up"),
    },
    PageDown: {
        label: () => "PgDn",
        screenReaderText: localization => localization.tx("Page Down"),
    },
    Period: {
        label: () => ".",
        screenReaderText: localization => localization.tx("Period [noun]"),
    },
    Plus: {
        label: () => "+",
        screenReaderText: localization => localization.tx("Plus [noun]"),
    },
    Minus: {
        label: () => "-",
        screenReaderText: localization => localization.tx("Minus [noun]"),
    },
    Pound: {
        label: () => "#",
        screenReaderText: localization => localization.tx("Pound [noun]"),
    },
    Semicolon: {
        label: () => ";",
        screenReaderText: localization => localization.tx("Semicolon [noun]"),
    },
    Space: {
        label: () => "Space",
        screenReaderText: localization => localization.tx("Space [noun]"),
    },
} as KeyboardShortcutLabelSpecialKeysMap;
export type KeyboardShortcutLabelSpecialShortcutKey = keyof typeof specialKeysMap & string;
const specialReservedKeysMap = {
    Control: {
        label: () => "Ctrl",
        screenReaderText: localization => localization.tx("Control [noun]"),
    },
    MetaOrControl: {
        label: browserHost => (browserHost.isMac() ? "⌘" : "Ctrl"),
        screenReaderText: (localization, browserHost) => {
            return browserHost.isMac()
                ? localization.tx("Command [noun]")
                : localization.tx("Control [noun]");
        },
    },
    Shift: {
        label: browserHost => (browserHost.isMac() ? "⇧" : "Shift"),
        screenReaderText: (localization: LocalizationService) => localization.tx("Shift [noun]"),
    },
    Tab: {
        label: () => "Tab",
        screenReaderText: (localization: LocalizationService) => localization.tx("Tab [noun]"),
    },
} as KeyboardShortcutLabelSpecialKeysMap;
export type KeyboardShortcutLabelSpecialReservedShortcutKey = keyof typeof specialReservedKeysMap & string;
export const getSpecialKeysReverseMap = (browserHost: BrowserHostService): Record<string, string> => {
    const reverseMap: Record<string, string> = {};
    const keys = Object.keys(specialKeysMap);
    keys.forEach(key => {
        const value = specialKeysMap[key];
        if (value) {
            const label = value.label(browserHost);
            reverseMap[label] = key;
        }
    });
    return reverseMap;
};
export type KeyboardShortcutLabelLetterKey = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J" | "K" | "L" | "M" | "N" | "O" | "P" | "Q" | "R" | "S" | "T" | "U" | "V" | "W" | "X" | "Y" | "Z" | "ö";
export type KeyboardShortcutLabelNumberKey = "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "0";
export type KeyboardShortcutLabelShortcutKey = KeyboardShortcutLabelLetterKey | KeyboardShortcutLabelNumberKey | KeyboardShortcutLabelSpecialShortcutKey;
export type KeyboardShortcutLabelSpecialKey = KeyboardShortcutLabelSpecialShortcutKey | KeyboardShortcutLabelSpecialReservedShortcutKey;
export type KeyboardShortcutLabelAnyKey = KeyboardShortcutLabelShortcutKey | KeyboardShortcutLabelSpecialKey;
export const KeyboardShortcutLabel: React.FC<KeyboardShortcutLabelProps> = (props: KeyboardShortcutLabelProps) => {
    const { hasMetaOrCtrlKey, hasOnlyCtrlKey, hasShiftKey, hasTabKey, services, shortcutKey } = props;
    const hasShortcutKeyOrKeys = Array.isArray(shortcutKey) ? shortcutKey?.length > 0 : shortcutKey;
    if (!hasMetaOrCtrlKey &&
        !hasOnlyCtrlKey &&
        !hasShiftKey &&
        !hasTabKey &&
        !hasShortcutKeyOrKeys) {
        throw new Error("KeyboardShortcutLabel should be provided at least one key (meta/shift/tab/shortcut) to render");
    }
    const theme = props.theme ? props.theme : "light";
    return (<>
            <span className={withHighlightSol(cx("KeyboardShortcutLabel", `KeyboardShortcutLabel--${props.size}`, `KeyboardShortcutLabel--${theme}`, props.className))} aria-hidden>
                {hasMetaOrCtrlKey ? wrapShortcutKey("MetaOrControl", services) : null}
                {hasOnlyCtrlKey ? wrapShortcutKey("Control", services) : null}
                {hasShiftKey ? wrapShortcutKey("Shift", services) : null}
                {hasTabKey ? wrapShortcutKey("Tab", services) : null}
                {shortcutKey ? wrapShortcutKey(shortcutKey, services) : null}
            </span>
            <ScreenReaderOnly>{getScreenReaderText(props)}</ScreenReaderOnly>
        </>);
};
const wrapIndividualShortcutKey = (shortcutKey: KeyboardShortcutLabelAnyKey, services: UiServiceSet) => {
    const shouldDisplayMacSymbol = ["MetaOrControl", "Shift"].indexOf(shortcutKey) !== -1 && services.browserHost.isMac();
    return (<span className={cx({
            "KeyboardShortcutLabel-key--isMacSymbol": shouldDisplayMacSymbol,
        }, "KeyboardShortcutLabel-key")}>
            {getValueForKey({ isScreenReader: false, services, shortcutKey })}
        </span>);
};
const wrapShortcutKey = (shortcutKey: KeyboardShortcutLabelAnyKey | KeyboardShortcutLabelShortcutKey[], services: UiServiceSet) => {
    if (!Array.isArray(shortcutKey)) {
        return wrapIndividualShortcutKey(shortcutKey, services);
    }
    return shortcutKey.map(key => wrapIndividualShortcutKey(key, services));
};
const getScreenReaderText = (props: KeyboardShortcutLabelProps) => {
    const { hasMetaOrCtrlKey, hasShiftKey, hasTabKey, services, shortcutKey } = props;
    const { tx } = services.localization;
    const shortcutKeys = [];
    if (hasMetaOrCtrlKey) {
        shortcutKeys.push(getValueForKey({ isScreenReader: true, services, shortcutKey: "MetaOrControl" }));
    }
    if (hasShiftKey) {
        shortcutKeys.push(getValueForKey({ isScreenReader: true, services, shortcutKey: "Shift" }));
    }
    if (hasTabKey) {
        shortcutKeys.push(getValueForKey({ isScreenReader: true, services, shortcutKey: "Tab" }));
    }
    if (Array.isArray(shortcutKey) && shortcutKey.length) {
        shortcutKeys.push(...shortcutKey.map(key => getValueForKey({ isScreenReader: true, services, shortcutKey: key })));
    }
    else if (!Array.isArray(shortcutKey) && shortcutKey) {
        shortcutKeys.push(getValueForKey({ isScreenReader: true, services, shortcutKey }));
    }
    const formattedShortcutKey = LocalizationHelpers.localizedGrammaticalList(shortcutKeys, "and", services.localization);
    return tx("Keyboard shortcut: {shortcutKeys}", {
        shortcutKeys: formattedShortcutKey,
    });
};
const isShortcutKeyASpecialKey = (shortcutKey: KeyboardShortcutLabelAnyKey): shortcutKey is KeyboardShortcutLabelSpecialKey => {
    const isSingleLetterOrNumber = shortcutKey.match(/^[A-Z0-9ö]{1}$/g);
    return Maybe.isNone(isSingleLetterOrNumber);
};
const getValueForKey = ({ isScreenReader, services, shortcutKey, }: {
    isScreenReader: boolean;
    services: UiServiceSet;
    shortcutKey: KeyboardShortcutLabelAnyKey;
}): string => {
    if (isShortcutKeyASpecialKey(shortcutKey)) {
        const { browserHost, localization } = services;
        const keysMap = { ...specialKeysMap, ...specialReservedKeysMap };
        const keyObject = keysMap[shortcutKey];
        if (!keyObject) {
            services.errorNotification.recordWarning("KeyboardShortcutLabel is using an unsupported special character for shortcutKey", {
                assigneeTaskId: "1201615857114054",
                additionalProjectIds: ["1173133012646957"],
                metadata: {
                    keyboard_shortcut_key: shortcutKey,
                },
            });
            return shortcutKey;
        }
        const shortcutText: string = isScreenReader
            ? keyObject.screenReaderText(localization, browserHost)
            : keyObject.label(browserHost);
        return shortcutText;
    }
    return shortcutKey;
};
KeyboardShortcutLabel.displayName = "KeyboardShortcutLabel";
KeyboardShortcutLabel.defaultProps = {
    size: "normal",
};
