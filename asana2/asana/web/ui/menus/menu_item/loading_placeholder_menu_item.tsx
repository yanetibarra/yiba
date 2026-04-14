import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { LoadingPlaceholderMenuItemPresentation } from "asana/web/ui/menus/presentation/loading_placeholder_menu_item_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface LoadingPlaceholderMenuItemProps {
    "aria-label"?: string;
    className?: string;
    services: UiServiceSet;
}
export const LoadingPlaceholderMenuItem: React.FC<LoadingPlaceholderMenuItemProps> = ({ className, services, ...props }) => (<LoadingPlaceholderMenuItemPresentation className={withHighlightSol(cx("LoadingPlaceholderMenuItem", className), { type: "core" })} aria-label={props["aria-label"] ?? services.localization.tx("Loading... [verb]")} services={services}>
        <div className="LoadingPlaceholderMenuItem-placeholder"/>
    </LoadingPlaceholderMenuItemPresentation>);
LoadingPlaceholderMenuItem.displayName = "LoadingPlaceholderMenuItem";
