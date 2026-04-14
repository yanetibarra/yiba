import type { AbstractModalRoute, AbstractRoute, AbstractTopLevelRoute, } from "asana/web/routes/base/base_routes";
export type AsanaTopLevelRoute = AbstractTopLevelRoute<"Asana">;
export interface AsanaTopLevelRouteWithName extends AsanaTopLevelRoute, AbstractRoute<string> {
}
export const routeWithName = (route: AsanaTopLevelRoute | AsanaBaseModalRoute): AsanaTopLevelRouteWithName => {
    return route as AsanaTopLevelRouteWithName;
};
export type AsanaBaseModalRoute = AbstractModalRoute<"Asana">;
export interface AsanaModalRoute<ModalType extends string> extends AsanaBaseModalRoute, AbstractRoute<ModalType> {
}
export type AsanaDefaultRoutingInfo = {
    myTasksRoute: AsanaTopLevelRoute;
};
export type AsanaRouteChangeRequest = (currentRoute: AsanaTopLevelRoute, defaultRoutingInfo: AsanaDefaultRoutingInfo) => AsanaTopLevelRoute;
