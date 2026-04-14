import * as Url from "luna/web/url-parse";
export const SchemeAllowList: string[] = ["https", "http", "asana", "evernote", "mailto"];
export function isSafeExternalLink(_url: string): boolean {
    return isUrlSchemeAllowListed(_url, SchemeAllowList);
}
export function isUrlSchemeAllowListed(_url: string, schemeAllowList: string[] = SchemeAllowList): boolean {
    const { protocol } = Url.parse(_url);
    return protocol
        ? schemeAllowList.map(s => s + ":").indexOf(protocol.toLowerCase()) !== -1
        : false;
}
