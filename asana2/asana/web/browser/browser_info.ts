export type BrowserDeprecationLevel = "red" | "orangeDismissible" | "orangeNondismissible" | "yellow" | "green";
const LunaUiBrowserInfo = /(\bmobile\b|iphone|ipod|ipad|blackberry|bb10|android|palm|windows\s+ce|windows\sphone|AsanaMobilePageLoadTest)/i;
const BROWSER_RECORDS = [
    {
        searchString: "AsanaDesktopOfficial",
        name: "AsanaDesktopOfficial",
        versionSearchString: "AsanaDesktopOfficial/",
    },
    {
        searchString: "Edge",
        name: "LegacyEdge",
    },
    {
        searchString: "Edg",
        name: "Edge",
    },
    {
        searchString: "Chrome",
        name: "Chrome",
    },
    {
        searchString: "AsanaAndroidApp",
        name: "AsanaAndroidApp",
        versionSearchString: "AsanaAndroidApp",
    },
    {
        searchString: "Apple",
        name: "Safari",
        versionSearchString: "Version",
    },
    {
        searchString: "Firefox",
        name: "Firefox",
    },
    {
        searchString: "MSIE",
        name: "Explorer",
    },
    {
        searchString: "Trident",
        name: "Explorer",
        versionSearchString: "rv",
    },
    {
        searchString: "Gecko",
        name: "Mozilla",
        versionSearchString: "rv",
    },
    {
        searchString: "Android",
        name: "Android",
    },
] as const;
type ArrayElement<A> = A extends readonly (infer T)[] ? T : never;
type BrowserRecordType = ArrayElement<typeof BROWSER_RECORDS>;
export type MobileOsType = "ios" | "android";
export type OsType = "Windows" | "Mac OS" | "Linux";
export const UNKNOWN_VERSION = "an unknown version";
export function isTouchScreenAndProbablyMobile(userAgent: string | null): boolean {
    return !!userAgent && LunaUiBrowserInfo.test(userAgent);
}
export function isMacDesktop(userAgent: string | null): boolean {
    return !!userAgent && userAgent.indexOf("AsanaDesktopOfficial darwin") !== -1;
}
export function isWindowsDesktop(userAgent: string | null): boolean {
    return !!userAgent && userAgent.indexOf("AsanaDesktopOfficial win32") !== -1;
}
export function isAsanaDesktopApp(userAgent: string | null): boolean {
    return (!!userAgent && isMacDesktop(userAgent)) || isWindowsDesktop(userAgent);
}
export function desktopAppNameOrNull(userAgent: string | null): string | null {
    if (userAgent === null || userAgent === "" || !/AsanaDesktopOfficial/.test(userAgent)) {
        return null;
    }
    if (/AsanaDesktopOfficial win32/.test(userAgent)) {
        return "AsanaDesktop_Windows";
    }
    else if (/AsanaDesktopOfficial darwin/.test(userAgent)) {
        return "AsanaDesktop_Mac";
    }
    else {
        return "AsanaDesktop";
    }
}
export function desktopVersionStringOrNull(userAgent: string | null): string | null {
    if (userAgent === null) {
        return null;
    }
    const match = userAgent.match(/AsanaDesktopOfficial \w+\/(\d+\.\d+\.\d+(?:\-\w+)?)/);
    return match && match[1];
}
export function mobileOsType(userAgent: string | null): MobileOsType | null {
    if (!userAgent) {
        return null;
    }
    const is_ios = /iphone|ipad|ipod/gi.test(userAgent);
    const is_android = userAgent.indexOf("Android") !== -1;
    if (is_ios) {
        return "ios";
    }
    else if (is_android) {
        return "android";
    }
    else {
        return null;
    }
}
type DeprecationVersionCutOff = {
    red: number;
    orangeDismissible: number;
    orangeNondismissible: number;
    yellow: number;
};
const DeprecationVersionCutOffs: Record<"chrome" | "firefox" | "legacyEdge" | "safari", DeprecationVersionCutOff> = {
    chrome: {
        red: 102,
        orangeNondismissible: 128,
        orangeDismissible: 128,
        yellow: 128,
    },
    firefox: {
        red: 102,
        orangeNondismissible: 128,
        orangeDismissible: 128,
        yellow: 128,
    },
    legacyEdge: {
        red: 1 / 0,
        orangeNondismissible: 1 / 0,
        orangeDismissible: 1 / 0,
        yellow: 1 / 0,
    },
    safari: {
        red: 15,
        orangeNondismissible: 18,
        orangeDismissible: 18,
        yellow: 18,
    },
};
function deprecationLevelFromVersion(version: number, cutOff: DeprecationVersionCutOff): BrowserDeprecationLevel {
    if (version < cutOff.red) {
        return "red";
    }
    else if (version < cutOff.orangeNondismissible) {
        return "orangeNondismissible";
    }
    else if (version < cutOff.orangeDismissible) {
        return "orangeDismissible";
    }
    else if (version < cutOff.yellow) {
        return "yellow";
    }
    else {
        return "green";
    }
}
export class BrowserInfo {
    private _matchingRecord: BrowserRecordType | null;
    private _userAgent: string;
    constructor(userAgent: string | null) {
        this._matchingRecord = null;
        this._userAgent = userAgent ?? "";
        if (!this._userAgent) {
            return;
        }
        for (let i = 0; i < BROWSER_RECORDS.length; i++) {
            const record = BROWSER_RECORDS[i]!;
            if (this._userAgent.indexOf(record.searchString) !== -1) {
                this._matchingRecord = record;
                break;
            }
        }
    }
    userAgent(): string {
        return this._userAgent;
    }
    name(): BrowserRecordType["name"] | "An unknown browser" {
        return this._matchingRecord === null ? "An unknown browser" : this._matchingRecord.name;
    }
    version(): number | "an unknown version" {
        if (this._matchingRecord !== null) {
            const versionSearchString = (this._matchingRecord as any).versionSearchString ||
                this._matchingRecord.searchString;
            const index = this._userAgent!.indexOf(versionSearchString);
            if (index !== -1) {
                return parseFloat(this._userAgent!.substring(index + versionSearchString.length + 1));
            }
        }
        return UNKNOWN_VERSION;
    }
    isAsanaDesktopApp(): boolean {
        return isAsanaDesktopApp(this._userAgent);
    }
    isMacDesktop(): boolean {
        return isMacDesktop(this._userAgent);
    }
    isWindowsDesktop(): boolean {
        return isWindowsDesktop(this._userAgent);
    }
    desktopAppName(): string | null {
        return desktopAppNameOrNull(this._userAgent);
    }
    isEdgeOrLegacyEdge(): boolean {
        return this.name() === "Edge" || this.name() === "LegacyEdge";
    }
    mobileOsType(): MobileOsType | null {
        return mobileOsType(this._userAgent);
    }
    isProbablyMobile(): boolean {
        return isTouchScreenAndProbablyMobile(this._userAgent);
    }
    osType(): MobileOsType | OsType | null {
        const maybeMobileOsType = mobileOsType(this._userAgent);
        if (maybeMobileOsType !== null) {
            return maybeMobileOsType;
        }
        const isMac = !!this._userAgent && (this._userAgent.indexOf("Mac OS") !== -1 || this.isMacDesktop());
        const isWindows = !!this._userAgent &&
            (this._userAgent.indexOf("Windows") !== -1 || this.isWindowsDesktop());
        const isLinux = !!this._userAgent && this._userAgent.indexOf("Linux") !== -1;
        if (isMac) {
            return "Mac OS";
        }
        else if (isWindows) {
            return "Windows";
        }
        else if (isLinux) {
            return "Linux";
        }
        else {
            return null;
        }
    }
    nameAndVersion(): string {
        return `${this.name()} ${this.version()}`;
    }
    isSupported(): boolean {
        return this.deprecationLevel() !== "red";
    }
    deprecationLevel(): BrowserDeprecationLevel {
        const name = this.name();
        const version = this.version();
        if (version === UNKNOWN_VERSION) {
            if (name === "Safari" ||
                name === "AsanaAndroidApp" ||
                name === "AsanaDesktopOfficial") {
                return "green";
            }
            return "red";
        }
        switch (name) {
            case "Firefox":
                return deprecationLevelFromVersion(version, DeprecationVersionCutOffs.firefox);
            case "Chrome":
            case "Edge":
                return deprecationLevelFromVersion(version, DeprecationVersionCutOffs.chrome);
            case "LegacyEdge":
                return deprecationLevelFromVersion(version, DeprecationVersionCutOffs.legacyEdge);
            case "Safari":
                return deprecationLevelFromVersion(version, DeprecationVersionCutOffs.safari);
            case "AsanaAndroidApp":
            case "AsanaDesktopOfficial":
                return "green";
            case "Explorer":
            case "Mozilla":
            case "An unknown browser":
            case "Android":
                return "red";
            default:
                const invalidName: never = name;
                throw new Error(`Invalid name ${invalidName}`);
        }
    }
}
