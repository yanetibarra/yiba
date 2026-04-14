import type * as DesktopLoggingTypes from "asana/desktop/src/types/logging/desktop_logging_types";
import type * as ObjectId from "asana/web/datastore/object_model/object_id";
import type { AsanaRouteChangeRequest } from "asana/web/services/asana_navigation/asana_navigation_service";
export type InitializedLoginData = {
    clientIdentityToken: string;
    email: string;
};
export type UpdatePendingHandler = (newVersion: string) => void;
export type TrayWindowDisplayType = "default" | "timer" | "collapsed_timer";
export type DesktopFeature = "GlobalKeyboardShortcuts" | "FocusMode" | "TrayApp" | "LoginSettings";
export type DesktopSettings = GlobalKeyboardShortcutSettings | FocusModeSettings | TrayAppSettings | LoginItemSettings;
export type GlobalKeyboardShortcutSettings = {
    areGlobalKeyboardShortcutsEnabled: boolean;
};
export type FocusModeSettings = {
    soundEnabled: boolean;
    notificationsEnabled: boolean;
    persistentWidgetEnabled: boolean;
    soundOptions: {
        value: string;
        label: string;
    }[];
    selectedSound: string;
};
export type TrayAppSettings = {
    trayAppIconEnabled: boolean;
};
export type LoginItemSettings = {
    hasSetDefaultOpenAtLogin: boolean;
};
export type TabDisplayData = {
    title: string;
    isLoading: boolean;
    isActive: boolean;
};
export type DarkModeSetting = "light" | "dark";
export type ColorThemeProps = {
    darkModeSetting: DarkModeSetting;
    isGrayNavEnabled: boolean;
    isMaroonEnabled: boolean;
    isForestEnabled: boolean;
    isMidnightEnabled: boolean;
};
export type InitiateOAuthFlowParams = {
    appId: ObjectId.T<"ApiApp">;
    domainId: ObjectId.T<"Domain">;
    domainNames?: string[];
    domainUserId: ObjectId.T<"DomainUser">;
};
export type InitiateOAuthFlowResult = {
    status: "ok";
} | {
    status: "error";
    errorMessage?: string;
};
export interface DesktopService {
    getVersion: () => string;
    getPlatform: () => string | undefined;
    getArchitecture: () => string | undefined;
    getSystemArchitecture: () => Promise<string> | undefined;
    getSystemVersion: () => string | undefined;
    getAppMetrics: () => Promise<{
        percentCPUUsage: number;
        memoryUsage: number;
    }[]> | undefined;
    getSystemMemoryInfo: () => {
        total: number;
        free: number;
    } | undefined;
    getCurrentProcessMemoryUsage: () => Promise<number> | undefined;
    getCurrentProcessCpuPercentUsage: () => number | undefined;
    areTabsEnabled: () => boolean | undefined;
    getIsFullScreen: () => Promise<boolean>;
    registerMenuBarPreferencesHandler: (handler: () => void) => void;
    deregisterMenuBarPreferencesHandler: () => void;
    registerFullScreenHandler: (handler: (isFullScreen: boolean) => void) => void;
    deregisterFullScreenHandler: () => void;
    registerToggleWindowMaximizedHandler: (handler: (isWindowMaximized: boolean) => void) => void;
    deregisterToggleWindowMaximizedHandler: () => void;
    registerForceUpdateHandler: (handler: () => void) => void;
    deregisterForceUpdateHandler: () => void;
    registerUpdateTabsHandler: (handler: () => void) => void;
    deregisterUpdateTabsHandler: () => void;
    registerUpdateColorThemeHandler: (handler: (colorThemeProps: ColorThemeProps) => void) => void;
    deregisterUpdateColorThemeHandler: () => void;
    showAppBadgeNotificationDot: () => void;
    hideAppBadgeNotificationDot: () => void;
    registerMetaFHandler: (handler: () => void) => void;
    deregisterMetaFHandler: () => void;
    toggleMaximizeWindow: () => void;
    minimizeWindow: () => void;
    closeWindow: () => void;
    hideWindow: () => void;
    getIsWindowMaximized: () => Promise<boolean>;
    registerSendClientIdToDesktopStartSessionHandler: (handler: () => string | null) => void;
    mustUpdateDesktopApp: () => boolean;
    canInitiateDesktopAppUpdate: () => boolean;
    downloadUpdateAndRestart: () => void;
    registerUpdatePendingHandler: (handler: UpdatePendingHandler) => void;
    deregisterUpdatePendingHandler: () => void;
    registerNavigateToTaskHandler: (handler: (taskId: string | null) => void) => void;
    registerNavigateToSettingsHandler: (handler: () => void) => void;
    getPendingUpdateVersion: () => Promise<string | null>;
    restartForUpdate: () => void;
    retryLoadUrl: () => void;
    disableUndoRedoMenuItems: () => void;
    enableUndoRedoMenuItems: () => void;
    excludeNotificationsFromDisplay: (notificationIds: string[]) => void;
    isNotificationExcludedFromDisplay: (notificationId: string) => boolean;
    initializeLogin: (email: string) => void;
    initiateBrowserLoginFlow: (data: InitializedLoginData) => void;
    openTaskInLastFocusedAsanaWindow: (taskId: string | null, domainId: string | null) => void;
    getGlobalKeyboardShortcutSettings: () => Promise<boolean>;
    setGlobalKeyboardShortcutSettings: (areGlobalKeyboardShortcutsEnabled: boolean) => void;
    getDesktopSettings: (feature: DesktopFeature) => Promise<DesktopSettings | null>;
    setDesktopSettings: (feature: DesktopFeature, setting: Partial<DesktopSettings>, successCallback?: Function) => void;
    setOpenAtLoginSettings: (openAtLoginValue: boolean) => void;
    getOpenAtLoginSettings: () => Promise<boolean> | undefined;
    sendColorThemeProps: (colorTheme: ColorThemeProps) => void;
    enableTrayApp: (domainUserId?: number) => void;
    maybeCloseQuickAddTaskWindow: () => void;
    openAsanaLinkInNewWindow: (routeChangeRequest: AsanaRouteChangeRequest) => void;
    openLastFocusedAsanaWindow: () => void;
    openSettingsDialogInLastFocusedAsanaWindow: () => void;
    setQuickAddTaskId: (taskId: string) => void;
    getIsKeyAsanaWindow: () => Promise<boolean>;
    registerSetIsKeyAsanaWindowHandler: (handler: (isKeyAsanaWindow: boolean) => void) => void;
    deregisterSetIsKeyAsanaWindowHandler: () => void;
    destroyTrayApp: () => void;
    setTrayWindowDisplay: (displayType: TrayWindowDisplayType, width?: number) => void;
    registerTrayWindowDisplayChangedHandler: (handler: (displayType: TrayWindowDisplayType) => void) => void;
    deregisterTrayWindowDisplayChangedHandler: () => void;
    showTrayWindow: () => void;
    playTimerSound: () => void;
    reloadTrayWindow: () => void;
    createNewTab: () => void;
    closeTab: (index: number) => void;
    switchToTab: (index: number) => void;
    moveTab: (attr: {
        fromIndex: number;
        toIndex: number;
    }) => void;
    getTabs: () => Promise<TabDisplayData[]> | undefined;
    sendLunaUiEventFromLocalContent: DesktopLoggingTypes.LunaUiEventHandler;
    downloadLogFile: () => void;
    initiateOAuthFlow: (attr: InitiateOAuthFlowParams) => Promise<InitiateOAuthFlowResult>;
    shouldShowVersionDeprecationWarning: () => boolean;
    isOsVersionSoftDeprecated: () => boolean;
    isOsVersionHardDeprecated: () => boolean;
    getUpcomingDeprecationTimestampUtcMidnight: () => number;
    getLowestAllowedOsVersion: () => string | null;
    getUpcomingOsDeprecationTimestampUtcMidnight: () => number;
}
export type { DesktopService as default };
