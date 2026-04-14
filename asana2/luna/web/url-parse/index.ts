import type { ParsedUrlQueryInput } from "querystring";
import UrlParse from "url-parse";
export interface Url {
    auth: string;
    hash: string | null;
    host: string;
    hostname: string;
    href: string;
    origin: string;
    password: string;
    pathname: string;
    path: string | null;
    port: string;
    protocol: string;
    search: string | null;
    query: string | ParsedUrlQueryInput | null;
    slashes: boolean;
    username: string;
    format(): string;
}
const SLASHED_PROTOCOL: Record<string, boolean> = {
    http: true,
    https: true,
    ftp: true,
    gopher: true,
    file: true,
    "http:": true,
    "https:": true,
    "ftp:": true,
    "gopher:": true,
    "file:": true,
};
function parse(address: string, parse_query?: boolean): Url {
    let url: UrlParse<string>;
    try {
        url = UrlParse(address, "", false);
    }
    catch (e) {
        if (!(e instanceof URIError)) {
            throw e;
        }
        const node_url = new URL(address);
        const { username, password } = node_url;
        node_url.username = "";
        node_url.password = "";
        url = UrlParse(node_url.toString(), "", false);
        (url as any).username = username;
        (url as any).password = password;
        (url as any).auth = url.password ? url.username + ":" + url.password : url.username;
    }
    const extendedUrl: Url = {
        ...url,
        search: url.query,
        path: url.pathname || url.query ? (url.pathname || "") + (url.query || "") : null,
        query: parse_query
            ? UrlParse.qs.parse(url.query)
            : url.query.startsWith("?")
                ? url.query.substr(1)
                : url.query,
        format: parse.prototype.format,
    };
    extendedUrl.href = extendedUrl.format();
    return extendedUrl;
}
parse.prototype.format = function (this: Url) {
    let auth: string = this.auth || "";
    if (auth) {
        auth = encodeURIComponent(auth);
        auth = auth.replace(/%3A/i, ":");
        auth += "@";
    }
    let protocol: string = this.protocol || "";
    let pathname: string = this.pathname || "";
    let hash: string = this.hash || "";
    let host: string | boolean = false;
    let query: string | ParsedUrlQueryInput = "";
    if (this.host) {
        host = auth + this.host;
    }
    else if (this.hostname) {
        host =
            auth + (this.hostname.indexOf(":") === -1 ? this.hostname : "[" + this.hostname + "]");
        if (this.port) {
            host += ":" + this.port;
        }
    }
    if (this.query && typeof this.query === "object" && Object.keys(this.query).length) {
        query = UrlParse.qs.stringify(this.query);
    }
    let search: string = this.search || (query && "?" + query) || "";
    if (protocol && !protocol.endsWith(":")) {
        protocol += ":";
    }
    if (this.slashes || ((!protocol || SLASHED_PROTOCOL[protocol]) && host !== false)) {
        host = "//" + (host || "");
        if (!pathname.startsWith("/")) {
            pathname = "/" + pathname;
        }
    }
    else if (!host) {
        host = "";
    }
    if (hash && !hash.startsWith("#")) {
        hash = "#" + hash;
    }
    if (search && !search.startsWith("?")) {
        search = "?" + search;
    }
    pathname = pathname.replace(/[?#]/g, match => {
        return encodeURIComponent(match);
    });
    search = search.replace("#", "%23");
    return protocol + host + pathname + search + hash;
};
function urlFormat(obj: string | Url): string {
    if (typeof obj === "string") {
        obj = parse(obj);
    }
    return obj.format();
}
export { parse, urlFormat as format };
