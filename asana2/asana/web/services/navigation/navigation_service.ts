import type Releasable from "luna/web/tsutil/releasable";
import type SubscriptionManager from "luna/web/tsutil/subscription_manager";
import type { StoreApi } from "zustand";
export type RouteChangeRequest<Route, DefaultRoutingInfo> = (currentRoute: Route, defaultRoutingInfo: DefaultRoutingInfo) => Route;
export type RouteChangeRequestWithHistory<Route, DefaultRoutingInfo> = (currentRoute: Route, defaultRoutingInfo: DefaultRoutingInfo) => {
    route: Route;
    historyOperator: HistoryOperator;
};
export type HistoryOperator = "default" | "add" | "replace";
export const PERSISTED_QUERY_PARAM_NAMES: string[] = [
    "release_revision",
    "pageload_experiment",
    "use_dev_bundle",
    "traffic_group",
    "preferred_promotional_stages",
    "cell_name_override",
    "data_region",
    "opl",
    "embedded_browser",
];
export interface RoutingInfo<Route, DefaultRoutingInfo> {
    currentRoute: Route;
    defaultRoutingInfo: DefaultRoutingInfo;
}
export type RouteStore<Route, DefaultRoutingInfo> = StoreApi<RoutingInfo<Route, DefaultRoutingInfo>>;
export interface RouteHistoryInfo<Route> {
    routes: ReadonlyArray<Route>;
    currentRouteIndex: number;
    previousRouteIndex?: number;
    previousDistinctRouteIndex?: number;
}
export interface NavigationService<Route, DefaultRoutingInfo> {
    subscribeToCurrentRoute(callback: (routingInfo: {
        currentRoute: Route;
        defaultRoutingInfo: DefaultRoutingInfo;
    }) => void): () => void;
    currentRouteStore: RouteStore<Route, DefaultRoutingInfo>;
    currentRouteNonReactive(): Route;
    currentRoutingInfoNonReactive(): RoutingInfo<Route, DefaultRoutingInfo>;
    routeHistorySubscriptionManager: SubscriptionManager<RouteHistoryInfo<Route>>;
    requestChangeRoute(routeChange: RouteChangeRequest<Route, DefaultRoutingInfo>): void;
    requestChangeRouteInNewWindow(routeChange: RouteChangeRequest<Route, DefaultRoutingInfo>): void;
    requestChangeRouteCrossDomain(routeChange: RouteChangeRequest<Route, DefaultRoutingInfo>): void;
    requestChangeRouteAndHistory(routeChange: RouteChangeRequestWithHistory<Route, DefaultRoutingInfo>): void;
    requestPageloadToRoute(routeChange: RouteChangeRequest<Route, DefaultRoutingInfo>): void;
    routeToUrl(route: Route): string;
    registerNavigationBlocker(blocker: (previousRoute: Route, nextRoute: Route) => boolean): Releasable;
}
