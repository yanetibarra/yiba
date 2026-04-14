import TabKeyManager from "asana/web/keyboard_shortcuts/tab_key_manager";
import * as LocalKeyboardShortcutSpec from "asana/web/logging/specs/local_keyboard_shortcut/local_keyboard_shortcut_spec";
import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { shortcutNameForEvent } from "asana/web/util/event_helpers/index";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export interface LocalKeyboardShortcutsChildProps {
    onKeyDown?: React.KeyboardEventHandler;
}
export type LocalKeyboardShortcutsShortcutConfigs = Record<string, React.KeyboardEventHandler>;
export interface LocalKeyboardShortcutsProps {
    shortcuts: LocalKeyboardShortcutsShortcutConfigs;
    children: React.ReactElement<LocalKeyboardShortcutsChildProps>;
    services: UiServiceSet;
}
export interface LocalKeyboardShortcutsState {
}
export class LocalKeyboardShortcuts extends PureComponent<LocalKeyboardShortcutsProps, LocalKeyboardShortcutsState> {
    static readonly displayName = "LocalKeyboardShortcuts";
    static contextType: React.Context<TabKeyManager | null> = TabKeyManager.Context;
    context!: React.ContextType<typeof TabKeyManager.Context>;
    render(): React.ReactNode {
        return React.cloneElement(this.props.children, {
            onKeyDown: this._handleChildKeyDown,
        } as LocalKeyboardShortcutsChildProps);
    }
    private _handleChildKeyDown = (event: React.KeyboardEvent) => {
        const eventShortcutName = shortcutNameForEvent(event, this.context!.isTabKeyDownNonReactive(), this.props.services.browserHost);
        if (this.props.shortcuts.hasOwnProperty(eventShortcutName)) {
            this.props.services.logger.runWithMetadata<LocalKeyboardShortcutSpec.LocalKeyboardShortcutEvent>({
                action: "ShortcutActivated",
                subAction: eventShortcutName,
                specId: LocalKeyboardShortcutSpec.SpecId.LocalKeyboardShortcutEvent,
            }, () => {
                this.props.shortcuts[eventShortcutName]!(event);
            });
        }
        if (this.props.children.props.onKeyDown) {
            this.props.children.props.onKeyDown(event);
        }
    };
}
