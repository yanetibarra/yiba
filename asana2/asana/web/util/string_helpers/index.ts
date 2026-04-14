export { default as InterpolationHelper } from "asana/web/util/string_helpers/interpolation_helper";
import type LocalizationService from "asana/web/services/localization/localization_service";
const topLevelDomains = [
    "aero",
    "asia",
    "biz",
    "cat",
    "club",
    "com",
    "coop",
    "edu",
    "gov",
    "info",
    "int",
    "jobs",
    "mil",
    "mobi",
    "museum",
    "name",
    "net",
    "org",
    "onion",
    "pro",
    "tel",
    "travel",
    "ac",
    "ad",
    "ae",
    "af",
    "ag",
    "ai",
    "al",
    "am",
    "an",
    "ao",
    "aq",
    "ar",
    "as",
    "at",
    "au",
    "aw",
    "ax",
    "az",
    "ba",
    "bb",
    "bd",
    "be",
    "bf",
    "bg",
    "bh",
    "bi",
    "bj",
    "bm",
    "bn",
    "bo",
    "br",
    "bs",
    "bt",
    "bv",
    "bw",
    "by",
    "bz",
    "ca",
    "cc",
    "cd",
    "cf",
    "cg",
    "ch",
    "ci",
    "ck",
    "cl",
    "cm",
    "cn",
    "co",
    "cr",
    "cu",
    "cv",
    "cx",
    "cy",
    "cz",
    "cz",
    "de",
    "dj",
    "dk",
    "dm",
    "do",
    "dz",
    "ec",
    "ee",
    "eg",
    "er",
    "es",
    "et",
    "eu",
    "fi",
    "fj",
    "fk",
    "fm",
    "fo",
    "fr",
    "ga",
    "gb",
    "gd",
    "ge",
    "gf",
    "gg",
    "gh",
    "gi",
    "gl",
    "gm",
    "gn",
    "gp",
    "gq",
    "gr",
    "gs",
    "gt",
    "gu",
    "gw",
    "gy",
    "hk",
    "hm",
    "hn",
    "hr",
    "ht",
    "hu",
    "id",
    "ie",
    "il",
    "im",
    "in",
    "io",
    "iq",
    "ir",
    "is",
    "it",
    "je",
    "jm",
    "jo",
    "jp",
    "ke",
    "kg",
    "kh",
    "ki",
    "km",
    "kn",
    "kp",
    "kr",
    "kw",
    "ky",
    "kz",
    "la",
    "lb",
    "lc",
    "li",
    "lk",
    "lr",
    "ls",
    "lt",
    "lu",
    "lv",
    "ly",
    "ma",
    "mc",
    "md",
    "me",
    "mg",
    "mh",
    "mk",
    "ml",
    "mn",
    "mn",
    "mo",
    "mp",
    "mr",
    "ms",
    "mt",
    "mu",
    "mv",
    "mw",
    "mx",
    "my",
    "mz",
    "na",
    "nc",
    "ne",
    "nf",
    "ng",
    "ni",
    "nl",
    "no",
    "np",
    "nr",
    "nu",
    "nz",
    "nom",
    "pa",
    "pe",
    "pf",
    "pg",
    "ph",
    "pk",
    "pl",
    "pm",
    "pn",
    "pr",
    "ps",
    "pt",
    "pw",
    "py",
    "qa",
    "re",
    "ra",
    "rs",
    "ru",
    "rw",
    "sa",
    "sb",
    "sc",
    "sd",
    "se",
    "sg",
    "sh",
    "si",
    "sj",
    "sj",
    "sk",
    "sl",
    "sm",
    "sn",
    "so",
    "sr",
    "st",
    "su",
    "sv",
    "sy",
    "sz",
    "tc",
    "td",
    "tf",
    "tg",
    "th",
    "tj",
    "tk",
    "tl",
    "tm",
    "tn",
    "to",
    "tp",
    "tr",
    "tt",
    "tv",
    "tw",
    "tz",
    "ua",
    "ug",
    "uk",
    "us",
    "uy",
    "uz",
    "va",
    "vc",
    "ve",
    "vg",
    "vi",
    "vn",
    "vu",
    "wf",
    "ws",
    "ye",
    "yt",
    "yu",
    "za",
    "zm",
    "zw",
    "arpa",
];
const commonTopLevelDomains = [
    "biz",
    "com",
    "edu",
    "gov",
    "info",
    "net",
    "org",
    "ar",
    "au",
    "be",
    "bo",
    "br",
    "cl",
    "co",
    "de",
    "ec",
    "es",
    "eu",
    "fr",
    "io",
    "jp",
    "ly",
    "mx",
    "pe",
    "ru",
    "uk",
    "ve",
];
const urlRegexString = [
    "((http|ftp|https):\\/\\/)|",
    "([0-9a-z_-]+\\.)+",
    `(${topLevelDomains.join("|")})\\b`,
].join("");
const containsUrlRegex = new RegExp(urlRegexString, "i");
const regexForProtocols = "(https?://(www\\.)?|www\\.)";
const regexForDomainNameLinkifiable = "[0-9a-z_-]+(\\.[0-9a-z_-]+)?(\\.[0-9a-z_-]+)?";
const regexForDomainNameValid = "[0-9a-z_-]+(\\.[0-9a-z_-]+)*";
const regexForPath = "(/[^\\s<>]*)?";
const regexForMaybeQueryString = "(\\?(&?[^=&]*=[^=&]*)*)?";
const regexForMaybePort = "(\\:[0-9]+)?";
const validCommonTopLevelDomains = `(${commonTopLevelDomains.join("|")})`;
const startsWithoutProtocolsLinkifiable = `${regexForDomainNameLinkifiable}\\.${validCommonTopLevelDomains}${regexForPath}`;
const startsWithProtocolsLinkifiable = `${regexForProtocols}${regexForDomainNameLinkifiable}${regexForPath}`;
const startsWithoutProtocolsValid = `${regexForDomainNameValid}\\.[0-9a-z_-]+${regexForMaybePort}${regexForPath}`;
const startsWithProtocolsValid = `${regexForProtocols}${regexForDomainNameValid}${regexForMaybePort}${regexForPath}`;
export const possibleUrlRegexString: string = `${startsWithProtocolsLinkifiable}|${startsWithoutProtocolsLinkifiable}`;
const isLinkifiableRegexString = `^(${possibleUrlRegexString})$`;
const isLinkifiableRegex = new RegExp(isLinkifiableRegexString, "i");
const isUrlValidRegexString = `^((${startsWithProtocolsValid}|${startsWithoutProtocolsValid})${regexForMaybeQueryString})$`;
const isUrlValidRegex = new RegExp(isUrlValidRegexString, "i");
const urlProtocols = ["http://", "https://", "mailto:"];
const isUrlStartsWithValidProtocolRegexString = `^(${urlProtocols.join("|")})`;
const isUrlStartsWithValidProtocolRegex = new RegExp(isUrlStartsWithValidProtocolRegexString, "i");
export function capitalize(word: string): string {
    return word.charAt(0).toUpperCase() + word.slice(1);
}
export function regExpEscape(text: string): string {
    return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
}
export function truncateWithEllipsis(text: string, maxLength: number): string {
    if (text.length <= maxLength) {
        return text;
    }
    else {
        return text.substring(0, maxLength - 3) + "…";
    }
}
export function maybeWithTruncation(str: string, limit: number): string;
export function maybeWithTruncation(str: string | null | undefined, limit: number): string | null | undefined;
export function maybeWithTruncation(str: string | null | undefined, limit: number): string | null | undefined {
    if (!str || limit < 0 || str.length <= limit) {
        return str;
    }
    return str.slice(0, limit) + "\u2026";
}
export function maxOrPlus(count: number, max = 99): string {
    if (count > max) {
        return `${max}+`;
    }
    else {
        return `${count}`;
    }
}
export function pluralize(word: string, count: number, max = 99): string {
    return `${maxOrPlus(count, max)} ${pluralizeWordOnly(word, count)}`;
}
export function pluralizeWordOnly(word: string, count: number): string {
    return count === 1 ? word : `${word}s`;
}
export const EMAIL_LOCAL_PART_PATTERN = '^([A-Za-z0-9_*][^@<>$#:;,`"{|}()]*)@';
export const EMAIL_DOMAIN_PATTERN = "((?:[a-z0-9\\+](?:[a-z0-9-\\+]*[a-z0-9\\+])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9]))";
export const VALID_EMAIL_DOMAIN_REGEXP: RegExp = new RegExp(`^${EMAIL_DOMAIN_PATTERN}$`, "i");
export const VALID_EMAIL_REGEXP: RegExp = new RegExp(`${EMAIL_LOCAL_PART_PATTERN}${EMAIL_DOMAIN_PATTERN}$`, "i");
const VALID_EMAIL_LOCAL_PART_PATTERN_AND_PARTIAL_DOMAIN = new RegExp(`${EMAIL_LOCAL_PART_PATTERN}.*$`, "i");
const MAX_EMAIL_USERNAME_LENGTH = 64;
export function isValidEmail(email: string): boolean {
    if (VALID_EMAIL_REGEXP.test(email) === false) {
        return false;
    }
    const emailComponents = email.split("@");
    return (emailComponents[0]!.length <= MAX_EMAIL_USERNAME_LENGTH && emailComponents[1]!.length <= 255);
}
export function isValidEmailStarting(email: string): boolean {
    return VALID_EMAIL_LOCAL_PART_PATTERN_AND_PARTIAL_DOMAIN.test(email);
}
export function isValidEmailDomain(emailDomainStr: string): boolean {
    return VALID_EMAIL_DOMAIN_REGEXP.test(emailDomainStr) && emailDomainStr.length <= 255;
}
export function extractEmailDomain(email: string): string | null {
    const match = email.match(new RegExp("@(.*)$", "i"));
    return match && match[1]!;
}
export function emailSafeString(str: string): string | null {
    if (!str.match(/^[\x00-\x7F]*$/)) {
        return null;
    }
    const result = str
        .toLowerCase()
        .replace(/'/g, "")
        .replace(/\W/g, " ")
        .replace(/^\s+/, "")
        .replace(/\s+$/, "")
        .replace(/\s+/g, "-");
    if (result.length === 0 || result.length > MAX_EMAIL_USERNAME_LENGTH) {
        return null;
    }
    return result;
}
const VALID_NUMBER_REGEX = /^-?\d+(\.\d*)?$|^-?\.\d+$/;
export function isValidNumber({ numberString, allowEmptyString = false, }: {
    numberString: string;
    allowEmptyString?: boolean;
}): boolean {
    if (allowEmptyString && numberString === "") {
        return true;
    }
    return VALID_NUMBER_REGEX.test(numberString);
}
export function isNonNegativeNumber(numberString: string): boolean {
    return isValidNumber({ numberString }) && parseFloat(numberString) >= 0;
}
export function isPositiveNumber(numberString: string): boolean {
    return isValidNumber({ numberString }) && parseFloat(numberString) > 0;
}
export function numberOfDecimalPlaces(numberString: string): number {
    if (!isValidNumber({ numberString }) || numberString.indexOf(".") === -1) {
        return 0;
    }
    return numberString.split(".")[1]?.length ?? 0;
}
export type ConjunctionString = "and" | "or";
export function translateConjunction(conjunction: ConjunctionString, localization: LocalizationService): string {
    switch (conjunction) {
        case "and":
            return localization.tx("and [conjunction]");
        case "or":
            return localization.tx("or [conjunction]");
        default:
            throw new Error(`Unexpected conjunction ${conjunction}`);
    }
}
export function joinAsGrammaticalList(strings: string[], conjunction: ConjunctionString, localization: LocalizationService): string {
    const translatedConjunction = translateConjunction(conjunction, localization);
    switch (strings.length) {
        case 0:
            return "";
        case 1:
            return strings[0]!;
        case 2:
            return `${strings[0]} ${translatedConjunction} ${strings[1]}`;
        default:
            const stringsToJoin = strings.slice();
            stringsToJoin[strings.length - 1] =
                translatedConjunction + " " + stringsToJoin[strings.length - 1];
            return stringsToJoin.join(localization.config.grammaticalListSeparator);
    }
}
export function containsUrl(text: string): boolean {
    return containsUrlRegex.test(text);
}
export function isNullOrEmptyOrWhitespaceOnly(text: string | undefined): boolean {
    if (text === null || text === undefined || text.trim().length === 0) {
        return true;
    }
    return false;
}
export function countWords(text: string): number {
    if (isNullOrEmptyOrWhitespaceOnly(text)) {
        return 0;
    }
    return text.match(/[^\s]+/g)!.length;
}
export function countParagraphs(text: string): number {
    if (isNullOrEmptyOrWhitespaceOnly(text)) {
        return 0;
    }
    const paragraphs = text.match(/[^\r\n]+/g)!;
    const nonEmptyParagraphs = paragraphs.filter(subString => !isNullOrEmptyOrWhitespaceOnly(subString));
    return nonEmptyParagraphs.length;
}
export function shouldLinkifyString(text: string): boolean {
    return isLinkifiableRegex.test(text);
}
export function isValidUrl(text: string): boolean {
    return isUrlValidRegex.test(text);
}
export function doesUrlStartsWithValidProtocol(url: string): boolean {
    return isUrlStartsWithValidProtocolRegex.test(url);
}
export function escapeRegExp(str: string): string {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
export function countUtf8Bytes(s: string): number {
    let result = 0;
    for (let i = 0; i < s.length; i++) {
        const code = s.charCodeAt(i);
        result += code >> 11 ? 3 : code >> 7 ? 2 : 1;
    }
    return result;
}
export function truncateUtf8Bytes(s: string, limit: number): string {
    let currentCount = 0;
    for (let i = 0; i < s.length; i++) {
        const code = s.charCodeAt(i);
        currentCount += code >> 11 ? 3 : code >> 7 ? 2 : 1;
        if (currentCount > limit) {
            return s.substr(0, i);
        }
    }
    return s;
}
const DIGITS_REGEX = /^\d+$/;
export function containsOnlyDigits(str: string): boolean {
    if (str === "") {
        return true;
    }
    return DIGITS_REGEX.test(str);
}
export function isValidTotpCode(str: string): boolean {
    return str.length === 6 && containsOnlyDigits(str);
}
