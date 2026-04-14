import type { BrowserDeprecationLevel } from "asana/web/browser/browser_info";
interface BrowserHostService {
    isMac(): boolean;
    isWindows(): boolean;
    isAndroid(): boolean;
    isIOS(): boolean;
    isMobile(): boolean;
    isDesktop(): boolean;
    isMacDesktop(): boolean;
    isWindowsDesktop(): boolean;
    isIe(): boolean;
    isLegacyEdge(): boolean;
    isEdge(): boolean;
    isFirefox(): boolean;
    isSafari(): boolean;
    isChrome(): boolean;
    browser(): string;
    deprecationLevel(): BrowserDeprecationLevel;
    version(): number | null;
}
export type { BrowserHostService as default };
