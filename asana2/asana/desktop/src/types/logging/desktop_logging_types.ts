export type LogEventSingleValue = string | boolean | number | null;
export type LunaUiEventWithActionLocation = {
    action: string;
    location: string;
    [key: string]: LogEventSingleValue;
};
export type LunaUiEventHandler = (logEvent: LunaUiEventWithActionLocation, isUserActionEvent: boolean) => void;
export const NewTabContexts = {
    BrowserRedirect: "BrowserRedirect",
    ContextMenu: "ContextMenu",
    LinkOrNotification: "LinkOrNotification",
    NewTabButton: "NewTabButton",
    NewTabMenuItem: "NewTabMenuItem",
    NewTabShortcut: "NewTabShortcut",
    ReopenClosedTabMenuItem: "ReopenClosedTabMenuItem",
    ReopenClosedTabShortcut: "ReopenClosedTabShortcut",
    ReopenClosedTabsOnStartUp: "ReopenClosedTabsOnStartUp",
} as const;
export type NewTabContext = (typeof NewTabContexts)[keyof typeof NewTabContexts];
