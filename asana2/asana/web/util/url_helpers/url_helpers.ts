import type { ClusterConfig } from "luna/server/read/services/cluster_config/cluster_config_service";
import type ErrorNotificationService from "luna/web/error_reporting/error_notification_service";
import * as Maybe from "luna/web/tsutil/maybe";
import * as Url from "luna/web/url-parse";
export { isSafeExternalLink, isUrlSchemeAllowListed, SchemeAllowList, } from "asana/web/ui/link/helpers/link_helpers";
const StagRegex = /(stag\d+)/;
export const isAsanaWebAppUrl = (url: string, services: {
    clusterConfig: ClusterConfig;
    errorNotification: ErrorNotificationService;
}): boolean => {
    const asanaDomainPrefix = asanaDomainFromCluster(services);
    return url.startsWith(`https://${asanaDomainPrefix}`);
};
export const asanaUrl = (path: string, services: {
    clusterConfig: ClusterConfig;
    errorNotification: ErrorNotificationService;
}): string => {
    return `https://${asanaDomainFromCluster(services)}${path}`;
};
export const asanaUrlWithClusterString = ({ path, cluster, errorNotification, }: {
    path: string;
    cluster: string;
    errorNotification: ErrorNotificationService;
}): string => {
    return `https://${asanaDomainFromClusterString(cluster, errorNotification)}${path}`;
};
const asanaDomainFromCluster = (services: {
    clusterConfig: ClusterConfig;
    errorNotification: ErrorNotificationService;
}): string => {
    return asanaDomainFromClusterString(services.clusterConfig.cluster(), services.errorNotification);
};
const asanaDomainFromClusterString = (cluster: string, errorNotification: ErrorNotificationService): string => {
    switch (cluster) {
        case "prod":
        case "beta":
        case "prod-eu1":
        case "prod-au1":
        case "prod-jp1":
        case "prod-me1":
            return "app.asana.com";
        case "fedramp-prod":
            return "app.asana-gov.com";
        case "sand":
        case "test":
            return "localhost.asana.com:8180";
        default:
            const match = cluster.match(StagRegex);
            if (match) {
                return `${match[1]}.luna-s.org`;
            }
            else {
                errorNotification.recordWarning("Unrecognized cluster in cluster config:", {
                    metadata: {
                        cluster,
                    },
                    notifyExecutionContextOwners: true,
                });
                return "app.asana.com";
            }
    }
};
export function fileName(_url: string): string | null | undefined {
    const parsedUrl = Url.parse(_url);
    if (Maybe.isNone(parsedUrl.pathname)) {
        return null;
    }
    const fragments = parsedUrl.pathname.split("/");
    return fragments[fragments.length - 1] || null;
}
export function friendlyHostname(_url: string): string | null | undefined {
    const parsedUrl = Url.parse(_url);
    return parsedUrl.hostname ? parsedUrl.hostname.replace(/^www\./, "") : null;
}
export function urlRoot(_url: string): {
    hostname: string | null;
    port: string | null;
    protocol: string | null;
} | null {
    const parsedUrl = Url.parse(_url);
    if (!parsedUrl.hostname &&
        !parsedUrl.port &&
        (!parsedUrl.protocol || parsedUrl.protocol === "about:")) {
        return null;
    }
    return {
        hostname: parsedUrl.hostname,
        protocol: parsedUrl.protocol,
        port: parsedUrl.port,
    };
}
export const terminateLinkRegexString: string = "(?=" +
    "(?:" +
    "[\\s<>.,:;?!'\")\\]]|" +
    "(?:&|&amp;)(?:lt|gt|quot|apos|raquo|laquo|rsaquo|lsaquo);" +
    ")*" +
    "(?:$|['\\s<>\\[\\]\\(\\)])" +
    ")";
export const linkBodyRegexString = "[^\\s<>&][^\\s<>]*?";
export const linkRegularExpression: string = "^[a-zA-Z][a-zA-Z0-9+.-]*://" + linkBodyRegexString + terminateLinkRegexString + "$";
export const asanaHostnamesAndPorts: string[] = [
    "app.asana.com",
    "app.asana-gov.com",
    "localhost.asana.com:8180",
    "asana-sand.com:8180",
    "localhost.asana.com:8181",
    "asana-sand.com:8181",
    "test.asana.com",
];
const SANDBOX_SUBDOMAIN_HOSTNAME_REGEX = /^[a-zA-Z0-9][a-zA-Z0-9-]*\.localhost\.asana\.com:(8180|8181)$/;
export const SANDBOX_SUBDOMAIN_HOSTNAME_REGEX_STRING = "[a-zA-Z0-9][a-zA-Z0-9-]*\\.localhost\\.asana\\.com:(?:8180|8181)";
export const isAsanaHostnameAndPort = (host: string): boolean => {
    return asanaHostnamesAndPorts.includes(host) || SANDBOX_SUBDOMAIN_HOSTNAME_REGEX.test(host);
};
export const generalAsanaLinkRegex: RegExp = new RegExp("https://(?:" +
    asanaHostnamesAndPorts.map(a => `${a.replaceAll(".", "\\.")}`).join("|") +
    "|" +
    SANDBOX_SUBDOMAIN_HOSTNAME_REGEX_STRING +
    `)(?:/(?:(?!https?://)[\\w/\\-]){1,1000})?`, "g");
const matchUrlRegularExpression = "\\b[a-zA-Z][a-zA-Z0-9+.-]*://" + linkBodyRegexString + terminateLinkRegexString;
export const matchUrlRe: RegExp = new RegExp(matchUrlRegularExpression, "ig");
export function isValidUrl(_url: string): boolean {
    return !!_url.match(linkRegularExpression);
}
export const ROUTE_OBJECT_QUERY_PARAM_NAME = "serialized_route_object";
