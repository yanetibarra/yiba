import type UiServiceSet from "asana/web/service_sets/ui_service_set";
const PSEUDOLOCALES = ["x-asana-accents", "x-asana-ui-expansion", "x-asana-attribution"];
export function formatNumber(services: UiServiceSet, num: number, options?: Intl.NumberFormatOptions): string {
    const locale = services.localization.localeNonReactive().name;
    const safeLocale = PSEUDOLOCALES.includes(locale) ? "en" : locale;
    return new Intl.NumberFormat(safeLocale, options).format(num);
}
export function formatCompactNumber(services: UiServiceSet, num: number, options?: Omit<Intl.NumberFormatOptions, "notation" | "compactDisplay">): string {
    return formatNumber(services, num, {
        ...options,
        notation: "compact",
        compactDisplay: "short",
    });
}
