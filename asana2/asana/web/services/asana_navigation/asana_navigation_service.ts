import type { AsanaTopLevelRoute, AsanaDefaultRoutingInfo, } from "asana/web/routes/base/asana_base_routes";
import type { NavigationService, RouteChangeRequest, RoutingInfo, RouteHistoryInfo, } from "asana/web/services/navigation/navigation_service";
export type AsanaRouteChangeRequest = RouteChangeRequest<AsanaTopLevelRoute, AsanaDefaultRoutingInfo>;
export interface AsanaRoutingInfo extends RoutingInfo<AsanaTopLevelRoute, AsanaDefaultRoutingInfo> {
}
export interface AsanaRouteHistoryInfo extends RouteHistoryInfo<AsanaTopLevelRoute> {
}
export interface AsanaNavigationService extends NavigationService<AsanaTopLevelRoute, AsanaDefaultRoutingInfo> {
}
export type { AsanaNavigationService as default };
