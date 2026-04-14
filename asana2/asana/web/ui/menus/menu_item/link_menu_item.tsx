import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useLinkBase } from "asana/web/ui/link/link_base";
import { useMenuItemBase } from "asana/web/ui/menus/base/menu_item_base";
import { defaultMenuState } from "asana/web/ui/menus/composite_context_providers/menu_state";
import { useMenuStateProvider } from "asana/web/ui/menus/composite_context_providers/menu_state_provider";
import { MenuItemPresentation, type MenuItemPresentationProps, } from "asana/web/ui/menus/presentation/menu_item_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { DsysErrorBoundaryWarningOnly } from "asana/web/ui/util/error_boundary/dsys_error_boundary_warning_only";
import { mergeProps } from "asana/web/ui/util/merge_props";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import { getSearchableTermFromLabel } from "asana/web/ui/util/type_to_refine/type_to_refine_utils";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import React from "react";
export type LinkMenuItemItemIcon = React.ReactElement<{
    className?: string;
}>;
export interface LinkMenuItemProps extends Omit<MenuItemPresentationProps<"a">, "isDisabled" | "isSelectable"> {
    className?: string;
    services: UiServiceSet;
    parentFileName?: string;
    leftIcon?: MenuItemPresentationProps["leftIcon"];
    rightIcon?: MenuItemPresentationProps["rightIcon"];
    description?: MenuItemPresentationProps["description"];
    href: string;
    openInNewWindow?: boolean;
    onItemSelect?: (event: React.UIEvent) => void;
    searchableTerm?: string;
}
export const LinkMenuItem: React.ForwardRefComponent<HTMLAnchorElement, React.PropsWithChildren<LinkMenuItemProps>> = React.forwardRef<HTMLAnchorElement, React.PropsWithChildren<LinkMenuItemProps>>(({ className, onItemSelect, leftIcon, rightIcon, description, href, children, openInNewWindow, searchableTerm, services, id: idProp, parentFileName, ...otherProps }, ref) => {
    const errorBoundariesEnabled = services.experiments.enabled("dsys_error_boundaries_menus_selects");
    const defaultId = useUniqueId();
    const id = idProp ?? defaultId;
    const linkProps = useLinkBase({ href, openInNewWindow, services });
    const context = useMenuStateProvider();
    let boundaryError: Error | undefined;
    if (!context) {
        const errorMessage = `LinkMenuItem must be rendered within a MenuStateProvider (location: ${parentFileName ?? "not provided"})`;
        if (errorBoundariesEnabled) {
            boundaryError = new Error(errorMessage);
        }
        else {
            services.errorNotification.recordWarning(errorMessage, {
                subscriberTaskIds: ["1208662729911902"],
            });
        }
    }
    const state = context?.state ?? defaultMenuState();
    const menuItemProps = useMenuItemBase({
        ...otherProps,
        searchableTerm: searchableTerm ?? getSearchableTermFromLabel(children),
        onItemFound: state.setActiveId,
        as: "a",
        state,
        id,
        onClick: onItemSelect,
        onKeyDown: (event: React.KeyboardEvent<HTMLAnchorElement>) => {
            if (event.key === "Enter" || event.key === " ") {
                if (event.keyCode === 229 || event.nativeEvent?.isComposing) {
                    return;
                }
                event.currentTarget.click();
            }
        },
        isDisabled: false,
        services,
        ref,
    });
    const mergedProps = mergeProps(menuItemProps, linkProps);
    const mergedRefs = mergeRefs([menuItemProps.ref, linkProps.ref]);
    return (<MenuItemPresentation {...mergedProps} as="a" ref={mergedRefs} className={withHighlightSol(cx("LinkMenuItem", className), { type: "core" })} leftIcon={leftIcon} rightIcon={rightIcon} description={description} services={services}>
                {children}
                {errorBoundariesEnabled ? (<DsysErrorBoundaryWarningOnly error={boundaryError} services={services} errorNotificationParams={{
                subscriberTaskIds: ["1208662729911902"],
            }}/>) : null}
            </MenuItemPresentation>);
});
LinkMenuItem.displayName = "LinkMenuItem";
