import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useMenuBase } from "asana/web/ui/menus/base/menu_base";
import { useMenuState, type MenuStateArgs, } from "asana/web/ui/menus/composite_context_providers/menu_state";
import { MenuStateProvider } from "asana/web/ui/menus/composite_context_providers/menu_state_provider";
import { PaginatedMenuPresentation, type PaginatedMenuPresentationProps, } from "asana/web/ui/menus/presentation/paginated_menu_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { TypeToRefineContext } from "asana/web/ui/util/type_to_refine/type_to_refine_context";
import React from "react";
export interface PaginatedMenuProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    services: UiServiceSet;
    children?: React.ReactNode;
    onHide: MenuStateArgs["onHide"];
    focusOnMount?: MenuStateArgs["focusOnMount"];
    onScrollToBottom: PaginatedMenuPresentationProps["onScrollToBottom"];
    isLoading: PaginatedMenuPresentationProps["isLoading"];
}
export const PaginatedMenu: React.ForwardRefComponent<HTMLDivElement, PaginatedMenuProps> = React.forwardRef<HTMLDivElement, PaginatedMenuProps>(({ className, children, services, onHide, onScrollToBottom, isLoading, focusOnMount = true, ...restProps }, ref) => {
    const state = useMenuState({ focusOnMount, onHide, services });
    const menuProps = useMenuBase({ state, services, ref, ...restProps });
    return (<MenuStateProvider state={state} services={services}>
                    <TypeToRefineContext services={services}>
                        <PaginatedMenuPresentation {...menuProps} className={withHighlightSol(cx("PaginatedMenu", className), {
            type: "core",
        })} onScrollToBottom={onScrollToBottom} isLoading={isLoading} services={services}>
                            {children}
                        </PaginatedMenuPresentation>
                    </TypeToRefineContext>
                </MenuStateProvider>);
});
PaginatedMenu.displayName = "PaginatedMenu";
