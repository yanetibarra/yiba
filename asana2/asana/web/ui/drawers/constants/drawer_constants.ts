export { enterLarge as drawerOpenDuration, exitLarge as drawerCloseDuration, enterSmall as stepForwardDuration, exitSmall as stepBackwardDuration, enterOpacitySmall as stepOpacityForwardDuration, exitOpacitySmall as stepOpacityBackwardDuration, enterOpacitySmallFast as stepOpacityForwardDurationFast, exitOpacitySmallFast as stepOpacityBackwardDurationFast, } from "asana/web/ui/animation/duration_tokens";
export const DrawerWidthPxTokens = ["sizing-360", "sizing-480", "sizing-640"] as const;
export type DrawerWidthPxToken = (typeof DrawerWidthPxTokens)[number];
export type DrawerWidthPercent = number;
export const DrawerMaxWidthValues = [
    400,
    700,
    800,
    900,
] as const;
export type DrawerMaxWidth = (typeof DrawerMaxWidthValues)[number];
export const DrawerMinWidthValues = [
    320,
    400,
    495,
] as const;
export type DrawerMinWidth = (typeof DrawerMinWidthValues)[number];
export type DrawerResponsiveMinWidth = {
    tablet?: DrawerMinWidth;
    desktop?: DrawerMinWidth;
};
export const defaultDrawerWidth: DrawerWidthPxToken = "sizing-480";
export const DOCKED_SMART_CHAT_DRAWER_KEY = "dockedSmartChat";
export const DRAWER_BASE_ATTRIBUTE = "data-drawer-base";
export const DRAWER_TRIGGER_ATTRIBUTE = "data-drawer-trigger";
