import type TabKeyManager from "asana/web/keyboard_shortcuts/tab_key_manager";
import type ExperimentsService from "asana/web/services/experiments_service/experiments_service";
import type LoggingService from "asana/web/services/logging/logging_service";
import { LunaUiEvent } from "asana/web/services/logging/logging_service";
import { BrowserHostServiceImpl } from "asana/web/services_impl/browser_host/browser_host_service_impl";
import { KeyCode, keyCodeForKeyboardEvent, metaOrCtrl, shortcutNameForConfig, } from "asana/web/util/event_helpers/index";
import type ErrorNotificationService from "luna/web/error_reporting/error_notification_service";
import type Releasable from "luna/web/tsutil/releasable";
import ReleasableImpl from "luna/web/tsutil/releasable_impl";
import React from "react";
import ReactDOM from "react-dom";
export interface ShortcutIdentifier {
    keyCode: KeyCode;
    tabKey?: boolean;
    shiftKey?: boolean;
    metaOrCtrlKey?: boolean;
}
export interface ShortcutConfig extends ShortcutIdentifier {
    handler: (event: KeyboardEvent) => any;
}
export default class KeyboardShortcutManager {
    static readonly Context: React.Context<KeyboardShortcutManager | null> = React.createContext<KeyboardShortcutManager | null>(null);
    private _tabKeyManager: TabKeyManager;
    private _logger: LoggingService;
    private _errorNotification: ErrorNotificationService;
    private _registeredShortcuts: Record<string, Array<(event: KeyboardEvent) => any>> = {};
    private _experiments: ExperimentsService;
    constructor(tabKeyManager: TabKeyManager, logger: LoggingService, errorNotification: ErrorNotificationService, experiments: ExperimentsService) {
        this._tabKeyManager = tabKeyManager;
        this._logger = logger;
        this._errorNotification = errorNotification;
        this._experiments = experiments;
    }
    registerShortcut(config: ShortcutConfig): Releasable {
        const configKey = shortcutNameForConfig(config);
        if (!this._registeredShortcuts.hasOwnProperty(configKey)) {
            this._registeredShortcuts[configKey] = [];
        }
        const handlersForConfig = this._registeredShortcuts[configKey];
        handlersForConfig.unshift(config.handler);
        if (handlersForConfig.length > 2) {
            this._errorNotification.recordWarning(`KeyboardShortcutManager: too many registered handlers for ${configKey}.`, {
                extraMessages: [
                    handlersForConfig.length.toString(),
                    `You must release the previous shortcut before adding a new one.`,
                ],
            });
        }
        return new ReleasableImpl(() => handlersForConfig.splice(handlersForConfig.indexOf(config.handler), 1));
    }
    handleKeyDown(event: KeyboardEvent | React.KeyboardEvent): void {
        const preventKeyDownForHandledEvent = this._experiments.enabled("sol_keyboard_shortcut_prevent_default");
        if (preventKeyDownForHandledEvent && event.defaultPrevented) {
            return;
        }
        const isTabKeyDown = this._tabKeyManager.isTabKeyDownNonReactive();
        const browserHost = new BrowserHostServiceImpl();
        const config = {
            keyCode: keyCodeForKeyboardEvent(event),
            tabKey: isTabKeyDown,
            shiftKey: event.shiftKey,
            metaOrCtrlKey: metaOrCtrl(event, browserHost),
        };
        const shortcutName = shortcutNameForConfig(config);
        if (this._registeredShortcuts.hasOwnProperty(shortcutName) &&
            this._registeredShortcuts[shortcutName].length >= 1 &&
            !this._shouldIgnoreShortcutOnKeyDown(config, event)) {
            this._logger.buildAndLogUserActionEvent({
                ...new LunaUiEvent(),
                action: "ShortcutActivated",
                subAction: shortcutName.replace(/\+/g, ""),
                location: "KeyboardShortcutManager",
            });
            ReactDOM.unstable_batchedUpdates(() => {
                const callback = this._registeredShortcuts[shortcutName][0];
                if (typeof callback !== "function") {
                    this._errorNotification.recordWarning(`KeyboardShortcutManager: registeredShortcut for ${shortcutName} ` +
                        "is not a function.", { extraMessages: [callback, this._registeredShortcuts] });
                }
                else {
                    callback(this._isReactSyntheticEvent(event)
                        ? (event.nativeEvent as KeyboardEvent)
                        : event);
                }
            });
        }
        if (isTabKeyDown) {
            event.preventDefault();
        }
        if (keyCodeForKeyboardEvent(event) !== KeyCode.Tab) {
            event.stopPropagation();
        }
    }
    private _isTargetEditable(event: KeyboardEvent | React.KeyboardEvent): boolean {
        const target = event.target as HTMLElement;
        if (!target) {
            return false;
        }
        return (target.tagName === "TEXTAREA" || target.tagName === "INPUT" || target.isContentEditable);
    }
    private _shouldIgnoreShortcutOnKeyDown(config: ShortcutIdentifier, event: KeyboardEvent | React.KeyboardEvent): boolean {
        const isEscapeKey = config.keyCode === KeyCode.Escape;
        return (!config.metaOrCtrlKey && !config.tabKey && !isEscapeKey && this._isTargetEditable(event));
    }
    private _isReactSyntheticEvent(event: KeyboardEvent | React.KeyboardEvent): event is React.KeyboardEvent {
        return (event as React.KeyboardEvent).nativeEvent !== undefined;
    }
}
