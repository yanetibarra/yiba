export const SupportedLocales = {
    en: "English",
    de: "Deutsch",
    es: "Español",
    fr: "Français",
    id: "Bahasa Indonesia",
    it: "Italiano",
    ja: "日本語",
    ko: "한국어",
    nl: "Nederlands",
    pl: "Polski",
    pt: "Português",
    ru: "Русский",
    sv: "Svenska",
    zh: "繁體中文",
    "x-asana-accents": "Áccénts (pseudo)",
    "x-asana-ui-expansion": "UI Expansion (pseudo)",
    "x-asana-attribution": "Who wrapped what? (pseudo)",
    ai: "Lara AI Polish (pseudo)",
};
const AsanaLocales = new Set(Object.keys(SupportedLocales).filter(key => key.indexOf("x-asana") !== -1 || key === "ai"));
export type SupportedLocale = keyof typeof SupportedLocales;
export const DefaultLocale = "en";
export const FakeLocale = "fake-locale";
function firstResult<T, R>(items: T[], func: (e: T) => R): R | null {
    for (const item of items) {
        const result = func(item);
        if (result) {
            return result;
        }
    }
    return null;
}
export class Locale {
    static isSupportedLocale(localeName: string): localeName is SupportedLocale {
        const locale_map = SupportedLocales as Record<string, string>;
        return locale_map[localeName] !== undefined;
    }
    static stringToSupportedLocale<T extends SupportedLocale>(localeName: T): T;
    static stringToSupportedLocale(possibleLocale: string): SupportedLocale | null;
    static stringToSupportedLocale(possibleLocale: string): SupportedLocale | null {
        const normalized = this.normalizeLocaleFormat(possibleLocale);
        if (this.isSupportedLocale(normalized)) {
            return normalized;
        }
        const generalized = normalized.replace(/-.*/, "");
        if (this.isSupportedLocale(generalized)) {
            return generalized;
        }
        return null;
    }
    static normalizeLocaleFormat(localeName: string): string {
        return localeName
            .toLowerCase()
            .replace(/;.*/, "")
            .replace(/[^a-z-]+/, "-");
    }
    static fromString(localeRequest: null): null;
    static fromString(localeRequest: SupportedLocale): Locale;
    static fromString(localeRequest: string | null): Locale | null;
    static fromString(localeRequest: string | null): Locale | null {
        if (!localeRequest) {
            return null;
        }
        const supportedLocale = this._firstSupportedLocaleFromString(localeRequest);
        return supportedLocale && new Locale(supportedLocale);
    }
    static nameFromStringOrNull(maybeLocale: string | null): string | null {
        const locale = Locale.fromString(maybeLocale);
        return locale ? locale.name : null;
    }
    private static _firstSupportedLocaleFromString(localeRequest: string): SupportedLocale | null {
        return firstResult(localeRequest.split(/,\s*/), l => Locale.stringToSupportedLocale(l));
    }
    isAsanaLocale(): boolean {
        return AsanaLocales.has(this.name);
    }
    localeForMarketingSiteUrl(): string {
        const acceptableLocalesForMarketingSite: Record<SupportedLocale, string> = {
            en: "",
            de: "de",
            es: "es",
            fr: "fr",
            id: "id",
            it: "it",
            ja: "ja",
            ko: "ko",
            nl: "nl",
            pl: "pl",
            pt: "pt",
            ru: "ru",
            sv: "sv",
            zh: "zh-tw",
            "x-asana-accents": "",
            "x-asana-ui-expansion": "",
            "x-asana-attribution": "",
            ai: "",
        };
        if (!acceptableLocalesForMarketingSite[this.name]) {
            return "";
        }
        return acceptableLocalesForMarketingSite[this.name];
    }
    localeForSalesforceHelpCenterUrl(): string {
        const acceptableLocalesForSalesforceHelpCenter: Record<Exclude<SupportedLocale, "ru">, string> = {
            "id": "in",
            "de": "de",
            "en": "en_US",
            "es": "es",
            "fr": "fr",
            "it": "it",
            "ja": "ja",
            "ko": "ko",
            "nl": "nl_NL",
            "pl": "pl",
            "pt": "pt_BR",
            "sv": "sv",
            "zh": "zh_TW",
            "x-asana-accents": "",
            "x-asana-ui-expansion": "",
            "x-asana-attribution": "",
            ai: "",
        };
        if (this.name === "ru" || !acceptableLocalesForSalesforceHelpCenter[this.name]) {
            return acceptableLocalesForSalesforceHelpCenter[DefaultLocale];
        }
        return acceptableLocalesForSalesforceHelpCenter[this.name];
    }
    private constructor(readonly name: SupportedLocale) { }
}
