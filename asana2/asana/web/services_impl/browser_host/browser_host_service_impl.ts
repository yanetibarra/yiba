import { BrowserInfo, type BrowserDeprecationLevel, UNKNOWN_VERSION, } from "asana/web/browser/browser_info";
import type BrowserHostService from "asana/web/services/browser_host/browser_host_service";
export interface BrowserHostNavigator {
    userAgent: string;
}
class BrowserHostServiceImpl implements BrowserHostService {
    private _browserInfo: BrowserInfo;
    constructor(nav?: BrowserHostNavigator) {
        this._browserInfo = new BrowserInfo((nav ?? navigator)?.userAgent);
    }
    isMac(): boolean {
        return this._browserInfo.osType() === "Mac OS" || this.isMacDesktop();
    }
    isWindows(): boolean {
        return this._browserInfo.osType() === "Windows" || this.isWindowsDesktop();
    }
    isIOS(): boolean {
        return this._browserInfo.mobileOsType() === "ios";
    }
    isAndroid(): boolean {
        return this._browserInfo.mobileOsType() === "android";
    }
    isMobile(): boolean {
        return !!this._browserInfo.mobileOsType();
    }
    isDesktop(): boolean {
        return this.isMacDesktop() || this.isWindowsDesktop();
    }
    isMacDesktop(): boolean {
        return this._browserInfo.isMacDesktop();
    }
    isWindowsDesktop(): boolean {
        return this._browserInfo.isWindowsDesktop();
    }
    isIe(): boolean {
        return this._browserInfo.name() === "Explorer";
    }
    isLegacyEdge(): boolean {
        return this._browserInfo.name() === "LegacyEdge";
    }
    isEdge(): boolean {
        return this._browserInfo.name() === "Edge";
    }
    isFirefox(): boolean {
        return this._browserInfo.name() === "Firefox";
    }
    isSafari(): boolean {
        return this._browserInfo.name() === "Safari";
    }
    isChrome(): boolean {
        return this._browserInfo.name() === "Chrome";
    }
    browser(): string {
        if (this.isDesktop()) {
            return "Asana Desktop";
        }
        else if (this.isIe()) {
            return "Internet Explorer";
        }
        else if (this.isLegacyEdge()) {
            return "Edge";
        }
        else {
            const name = this._browserInfo.name();
            if (name === "An unknown browser") {
                return "Unknown browser: " + this._browserInfo.userAgent();
            }
            else {
                return name;
            }
        }
    }
    deprecationLevel(): BrowserDeprecationLevel {
        return this._browserInfo.deprecationLevel();
    }
    version(): number | null {
        const version = this._browserInfo.version();
        if (version === UNKNOWN_VERSION) {
            return null;
        }
        return version;
    }
}
export { BrowserHostServiceImpl };
