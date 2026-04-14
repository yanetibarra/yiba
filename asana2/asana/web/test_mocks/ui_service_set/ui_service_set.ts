import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { BrowserHostServiceImpl } from "asana/web/services_impl/browser_host/browser_host_service_impl";
import { WindowServiceImpl } from "asana/web/services_impl/window_service_impl";
import * as ErrorNotificationMock from "asana/web/test_mocks/error_notification_mock/error_notification_mock";
import { LanguageConfigurations } from "asana/web/util/i18n_helpers/locale_helpers";
import { DefaultLocale } from "asana/web/util/i18n/locale";
import type Releasable from "luna/web/tsutil/releasable";

export type UiServiceSetMock = UiServiceSet;

function noop(): void {}

function makeReleasable(): Releasable {
    let released = false;
    return {
        release() { released = true; },
        isReleased() { return released; },
    };
}

function makeReleasableWithCleanup(cleanup: () => void): Releasable {
    let released = false;
    return {
        release() {
            if (!released) {
                cleanup();
                released = true;
            }
        },
        isReleased() { return released; },
    };
}

export function uiServiceSet(_opts: {}): { services: UiServiceSetMock } {
    const errorNotification = ErrorNotificationMock.create();

    const services: UiServiceSet = {
        browserHost: new BrowserHostServiceImpl(),

        desktop: {
            getVersion: () => "0.0.0",
            getPlatform: () => undefined,
            getArchitecture: () => undefined,
            getSystemArchitecture: () => undefined,
            getSystemVersion: () => undefined,
            getSystemMemoryInfo: () => undefined,
            getAppMetrics: () => undefined,
            getCurrentProcessMemoryUsage: () => undefined,
            getCurrentProcessCpuPercentUsage: () => undefined,
            areTabsEnabled: () => undefined,
            getIsFullScreen: () => Promise.resolve(false),
            registerMenuBarPreferencesHandler: noop,
            deregisterMenuBarPreferencesHandler: noop,
            registerFullScreenHandler: noop,
            deregisterFullScreenHandler: noop,
            registerToggleWindowMaximizedHandler: noop,
            deregisterToggleWindowMaximizedHandler: noop,
            registerForceUpdateHandler: noop,
            deregisterForceUpdateHandler: noop,
            registerUpdateTabsHandler: noop,
            deregisterUpdateTabsHandler: noop,
            registerUpdateColorThemeHandler: noop,
            deregisterUpdateColorThemeHandler: noop,
            showAppBadgeNotificationDot: noop,
            hideAppBadgeNotificationDot: noop,
            registerMetaFHandler: noop,
            deregisterMetaFHandler: noop,
            toggleMaximizeWindow: noop,
            minimizeWindow: noop,
            closeWindow: noop,
            hideWindow: noop,
            getIsWindowMaximized: () => Promise.resolve(false),
            registerSendClientIdToDesktopStartSessionHandler: noop,
            mustUpdateDesktopApp: () => false,
            canInitiateDesktopAppUpdate: () => false,
            downloadUpdateAndRestart: noop,
            registerUpdatePendingHandler: noop,
            deregisterUpdatePendingHandler: noop,
            registerNavigateToTaskHandler: noop,
            registerNavigateToSettingsHandler: noop,
            getPendingUpdateVersion: () => Promise.resolve(null),
            restartForUpdate: noop,
            retryLoadUrl: noop,
            disableUndoRedoMenuItems: noop,
            enableUndoRedoMenuItems: noop,
            excludeNotificationsFromDisplay: noop,
            isNotificationExcludedFromDisplay: () => false,
            initializeLogin: noop,
            initiateBrowserLoginFlow: noop,
            openTaskInLastFocusedAsanaWindow: noop,
            getGlobalKeyboardShortcutSettings: () => Promise.resolve(false),
            setGlobalKeyboardShortcutSettings: noop,
            getDesktopSettings: () => Promise.resolve(null),
            setDesktopSettings: noop,
            setOpenAtLoginSettings: noop,
            getOpenAtLoginSettings: () => undefined,
            sendColorThemeProps: noop,
            enableTrayApp: noop,
            maybeCloseQuickAddTaskWindow: noop,
            openAsanaLinkInNewWindow: noop,
            openLastFocusedAsanaWindow: noop,
            openSettingsDialogInLastFocusedAsanaWindow: noop,
            setQuickAddTaskId: noop,
            getIsKeyAsanaWindow: () => Promise.resolve(false),
            registerSetIsKeyAsanaWindowHandler: noop,
            deregisterSetIsKeyAsanaWindowHandler: noop,
            destroyTrayApp: noop,
            setTrayWindowDisplay: noop,
            registerTrayWindowDisplayChangedHandler: noop,
            deregisterTrayWindowDisplayChangedHandler: noop,
            showTrayWindow: noop,
            playTimerSound: noop,
            reloadTrayWindow: noop,
            createNewTab: noop,
            closeTab: noop,
            switchToTab: noop,
            moveTab: noop,
            getTabs: () => undefined,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            sendLunaUiEventFromLocalContent: noop as any,
            downloadLogFile: noop,
            initiateOAuthFlow: () => Promise.resolve({ status: "ok" as const }),
            shouldShowVersionDeprecationWarning: () => false,
            isOsVersionSoftDeprecated: () => false,
            isOsVersionHardDeprecated: () => false,
            getUpcomingDeprecationTimestampUtcMidnight: () => 0,
            getLowestAllowedOsVersion: () => null,
            getUpcomingOsDeprecationTimestampUtcMidnight: () => 0,
        },

        document: {
            activeElement: () => document.activeElement,
            addEventListener: (type, listener, useCapture) => {
                document.addEventListener(type, listener as EventListener, useCapture);
                return makeReleasableWithCleanup(() =>
                    document.removeEventListener(type, listener as EventListener, useCapture),
                );
            },
            addEventListenerToElement: (type, listener, element, useCapture) => {
                element.addEventListener(type, listener as EventListener, useCapture);
                return makeReleasableWithCleanup(() =>
                    element.removeEventListener(type, listener as EventListener, useCapture),
                );
            },
            body: () => document.body,
            head: () => document.head,
            createElement: (type) => document.createElement(type),
            createRange: () => document.createRange(),
            execCommand: (command) => document.execCommand(command),
            getElementById: (id) => document.getElementById(id),
            getElementsByTagName: (name) => document.getElementsByTagName(name),
            hasFocus: () => document.hasFocus(),
            setTitle: (title) => { document.title = title; },
            isCookieSet: (name) => document.cookie.split(";").some(c => c.trim().startsWith(name + "=")),
            setCookie: (name, value, options) => {
                let cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;
                if (options?.maxAgeInSeconds !== undefined) cookie += `; max-age=${options.maxAgeInSeconds}`;
                if (options?.sameSite) cookie += `; SameSite=${options.sameSite}`;
                if (options?.secure) cookie += "; Secure";
                if (options?.domain) cookie += `; domain=${options.domain}`;
                if (options?.path) cookie += `; path=${options.path}`;
                document.cookie = cookie;
            },
            deleteCookie: (name, options) => {
                let cookie = `${encodeURIComponent(name)}=; max-age=0`;
                if (options?.domain) cookie += `; domain=${options.domain}`;
                if (options?.path) cookie += `; path=${options.path}`;
                document.cookie = cookie;
            },
            visibilityState: () => document.visibilityState,
            onVisibleOrFocused: (func) => {
                if (!document.hidden) {
                    func();
                    return;
                }
                const handler = () => {
                    if (!document.hidden) {
                        document.removeEventListener("visibilitychange", handler);
                        func();
                    }
                };
                document.addEventListener("visibilitychange", handler);
            },
        },

        window: WindowServiceImpl.createFromGlobals(errorNotification),

        perfLogger: {
            logPerfEvent: noop,
            startPerfEvent: noop,
            endPerfEvent: noop,
            addMetadataToPerfEvent: noop,
            cancelPerfEvent: noop,
            hasOpenPerfEvent: () => false,
        },

        perfTiming: {
            now: () => performance.now(),
            mark: (name, options) => { performance.mark(name, options); },
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            measure: (name, startOrOptions?: any, endMark?: string) => {
                performance.measure(name, startOrOptions, endMark);
            },
        },

        chronometer: {
            now: () => performance.now(),
            dateNow: () => Date.now(),
            timeout: (callback, duration) => {
                const id = setTimeout(callback, duration);
                return makeReleasableWithCleanup(() => clearTimeout(id));
            },
            interval: (callback, intervalMs) => {
                const id = setInterval(callback, intervalMs);
                return makeReleasableWithCleanup(() => clearInterval(id));
            },
        },

        errorNotification,

        experiments: {
            enabled: () => false,
            hasFlag: () => false,
            variant: () => "not_in_experiment",
            getFeaturePreviewStatus: () => "not_applicable",
            featureFlagEnabledIgnoringExperiments: () => false,
        },

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        localization: {
            config: LanguageConfigurations[DefaultLocale],
            localeNonReactive: () => DefaultLocale as any,
            tx: (key: string) => key,
        } as any,

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        logger: {
            loggingServiceLogNonUserActionEvent: noop,
            loggingServiceLogUserActionEvent: noop,
            buildAndLogDefaultingToUserActionEvent: noop,
            buildAndLogUserActionEvent: noop,
            buildAndLogNonUserActionEvent: noop,
            serializableJsonFromLogEvent: () => ({}),
            addLoggingToUrlOnServerForEmailAction: (url: string) => url,
            trackingPixelUrlOnServer: () => "",
            registerAutomatedLogger: noop,
            runWithMetadata: (_metadata: unknown, callback: () => unknown) => callback(),
            runCustomAction: (_component: unknown, callback: () => unknown) => callback(),
            wrapInteraction: (_name: string, fn: (...args: unknown[]) => unknown) => fn,
            wrapAction: (_name: string, fn: (...args: unknown[]) => unknown) => fn,
            getActionsWithLogging: <T>(actions: T): T => actions,
        } as any,

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        productLimits: {
            isBelowLimit: () => true,
            isAboveLimit: () => false,
            isEqualToLimit: () => false,
            isBelowOrAtLimit: () => true,
            isAboveOrAtLimit: () => false,
            clipToLimit: (value: number) => value,
            getLimit: () => [noop, Infinity] as any,
            objectNotAvailable: () => ({ _escapeHatchCase: Symbol() }) as any,
            objectNotAvailableWithType: () => ({ _escapeHatchCase: Symbol() }) as any,
            objectWithTypeAndId: () => ({ _escapeHatchCase: Symbol() }) as any,
        } as any,

        urlService: {
            webappBaseUrl: () => window.location.origin,
            statelessEndpointBaseUrl: () => window.location.origin,
            getSupportUrl: () => "https://help.asana.com/",
            emailDomainsSupportUrl: () => "https://help.asana.com/",
            modSamlSetupSupportUrl: () => null,
        },
    };

    return { services };
}
