import type * as RouteId from "asana/web/routes/base/route_id";
export type AppNames = "Asana" | "AdminConsole";
export interface AbstractRoute<N extends string> {
    readonly name: N;
}
export interface AbstractRouteWithChild<C extends AbstractRoute<string>> {
    readonly child: C | undefined;
}
export interface AbstractTopLevelRoute<AppName extends AppNames> {
    readonly appName: AppName;
    readonly domain: RouteId.T<"Domain">;
    readonly modal?: AbstractModalRoute<AppName>;
    readonly hash?: string;
}
export interface AbstractModalRoute<AppName extends AppNames> {
    readonly appName: AppName;
    readonly modal?: AbstractModalRoute<AppName>;
}
export const activeModalRoute = <AppName extends AppNames>(route: AbstractModalRoute<AppName>): AbstractModalRoute<AppName> => {
    if (!route.modal) {
        return route;
    }
    return activeModalRoute(route.modal);
};
export const replaceActiveModalRoute = <M extends AbstractModalRoute<any>>(route: M, routeChangeRequest: (currentModalRoute: M) => M | undefined): M | undefined => {
    if (!route.modal) {
        return routeChangeRequest(route);
    }
    return {
        ...route,
        modal: replaceActiveModalRoute(route.modal, routeChangeRequest),
    };
};
export function setChild<R extends AbstractRouteWithChild<AbstractRoute<string>>>(route: R, child: R extends AbstractRouteWithChild<infer C> ? C : never): R {
    return {
        ...route,
        child,
    };
}
