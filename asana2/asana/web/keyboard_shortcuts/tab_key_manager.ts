import * as TabFocusHelpers from "asana/web/keyboard_shortcuts/tab_focus_helpers";
import type CoreServiceSet from "asana/web/service_sets/core_service_set";
import { LunaUiEvent } from "asana/web/services/logging/logging_service";
import { KeyCode, keyCodeForKeyboardEvent } from "asana/web/util/event_helpers/index";
import * as Collections from "luna/web/tsutil/collections";
import type Releasable from "luna/web/tsutil/releasable";
import ReleasableImpl from "luna/web/tsutil/releasable_impl";
import React from "react";
export default class TabKeyManager {
    static readonly Context: React.Context<TabKeyManager | null> = React.createContext<TabKeyManager | null>(null);
    private _isTabKeyDown = false;
    private _shouldSwitchFocusForwardOnTabUp = false;
    private _shouldSwitchFocusBackwardOnTabUp = false;
    private _tabKeyListenerId = 0;
    private _tabKeyListeners: Record<string, (isTabKeyDown: boolean) => any> = {};
    private _services: CoreServiceSet;
    private _contextStack: HTMLElement[];
    constructor(root: () => HTMLElement, services: CoreServiceSet) {
        const rootElement = root();
        this._contextStack = [rootElement];
        this._services = services;
    }
    isTabKeyDownNonReactive(): boolean {
        return this._isTabKeyDown;
    }
    setIsTabKeyDown(isTabKeyDown: boolean): void {
        if (this._isTabKeyDown === isTabKeyDown) {
            return;
        }
        this._isTabKeyDown = isTabKeyDown;
        Collections.forEach(this._tabKeyListeners, listener => {
            listener(isTabKeyDown);
        });
    }
    subscribeIsTabKeyDown(callback: (isTabKeyDown: boolean) => any): Releasable {
        const listenerId = this._tabKeyListenerId++;
        this._tabKeyListeners[listenerId] = callback;
        callback(this._isTabKeyDown);
        return new ReleasableImpl(() => delete this._tabKeyListeners[listenerId]);
    }
    handleKeyDownCapture(event: KeyboardEvent): void {
        if (keyCodeForKeyboardEvent(event) !== KeyCode.Tab) {
            this._shouldSwitchFocusForwardOnTabUp = false;
            this._shouldSwitchFocusBackwardOnTabUp = false;
        }
    }
    handleKeyDown(event: KeyboardEvent): void {
        if (keyCodeForKeyboardEvent(event) === KeyCode.Tab) {
            if (event.defaultPrevented) {
                this._shouldSwitchFocusForwardOnTabUp = false;
                this._shouldSwitchFocusBackwardOnTabUp = false;
            }
            else {
                if (event.shiftKey) {
                    this._shouldSwitchFocusForwardOnTabUp = false;
                    this._shouldSwitchFocusBackwardOnTabUp = true;
                }
                else {
                    this._shouldSwitchFocusForwardOnTabUp = true;
                    this._shouldSwitchFocusBackwardOnTabUp = false;
                }
            }
            this.setIsTabKeyDown(true);
            event.preventDefault();
        }
    }
    handleKeyUpCapture(event: KeyboardEvent): void {
        if (keyCodeForKeyboardEvent(event) === KeyCode.Tab) {
            this.setIsTabKeyDown(false);
            if (event.shiftKey && this._shouldSwitchFocusBackwardOnTabUp) {
                this._moveFocusInCurrentContext(false);
            }
            else if (!event.shiftKey && this._shouldSwitchFocusForwardOnTabUp) {
                this._moveFocusInCurrentContext(true);
            }
        }
        this._shouldSwitchFocusForwardOnTabUp = false;
        this._shouldSwitchFocusBackwardOnTabUp = false;
    }
    pushContext(contextRootNode: HTMLElement): Releasable {
        this._contextStack.push(contextRootNode);
        return new ReleasableImpl(() => {
            const index = this._contextStack.indexOf(contextRootNode);
            if (index !== -1) {
                this._contextStack.splice(index, 1);
            }
        });
    }
    private _moveFocusInCurrentContext(forward: boolean) {
        TabFocusHelpers.requestMoveFocus(this._contextStack[this._contextStack.length - 1], forward);
        this._services.logger.buildAndLogUserActionEvent({
            ...new LunaUiEvent(),
            action: forward ? "NextElementFocused" : "PreviousElementFocused",
            location: "TabKeyManager",
        });
    }
}
