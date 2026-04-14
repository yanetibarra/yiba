import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useMenuBase } from "asana/web/ui/menus/base/menu_base";
import { useMenuState, type MenuStateArgs, } from "asana/web/ui/menus/composite_context_providers/menu_state";
import { MenuStateProvider } from "asana/web/ui/menus/composite_context_providers/menu_state_provider";
import { MenuPresentation } from "asana/web/ui/menus/presentation/menu_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { useMergedHandlers } from "asana/web/ui/util/merge_handlers";
import { TypeToRefineContext } from "asana/web/ui/util/type_to_refine/type_to_refine_context";
import React from "react";
export interface SubmenuProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    services: UiServiceSet;
    children?: React.ReactNode;
    focusParent: () => void;
    onHide: MenuStateArgs["onHide"];
    focusOnMount?: MenuStateArgs["focusOnMount"];
}
export const Submenu: React.ForwardRefComponent<HTMLDivElement, SubmenuProps> = React.forwardRef<HTMLDivElement, SubmenuProps>(({ className, children, services, onHide: onHideProp, focusOnMount = true, focusParent, ...restProps }, ref) => {
    const onHide = () => {
        onHideProp();
        focusParent();
    };
    const state = useMenuState({
        focusOnMount,
        onHide,
        orientation: "vertical",
        services,
    });
    const menuProps = useMenuBase({ state, services, ref, ...restProps });
    const onKeyDown = useMergedHandlers(menuProps.onKeyDown, (event: React.KeyboardEvent) => {
        if (event.key === "ArrowLeft" || event.key === "Escape") {
            if (!event.defaultPrevented) {
                onHide();
                event.preventDefault();
            }
        }
    });
    return (<MenuStateProvider state={state} services={services}>
                <TypeToRefineContext services={services}>
                    <MenuPresentation {...menuProps} services={services} className={withHighlightSol(cx("Submenu", className), { type: "core" })} onKeyDown={onKeyDown}>
                        {children}
                    </MenuPresentation>
                </TypeToRefineContext>
            </MenuStateProvider>);
});
Submenu.displayName = "Submenu";
