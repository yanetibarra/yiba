import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useMenuBase } from "asana/web/ui/menus/base/menu_base";
import { useMenuState, type MenuStateArgs, } from "asana/web/ui/menus/composite_context_providers/menu_state";
import { MenuStateProvider } from "asana/web/ui/menus/composite_context_providers/menu_state_provider";
import { MenuPresentation } from "asana/web/ui/menus/presentation/menu_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { TypeToRefineContext } from "asana/web/ui/util/type_to_refine/type_to_refine_context";
import React from "react";
export type ActionMenuItemElement = React.ReactElement<{
    onItemSelect?: (event: React.UIEvent) => void;
}>;
export interface MenuProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    services: UiServiceSet;
    children?: React.ReactNode;
    onHide: MenuStateArgs["onHide"];
    focusOnMount?: MenuStateArgs["focusOnMount"];
}
export const Menu: React.ForwardRefComponent<HTMLDivElement, MenuProps> = React.forwardRef<HTMLDivElement, MenuProps>(({ className, children, services, onHide, focusOnMount = true, ...restProps }, ref) => {
    const state = useMenuState({ focusOnMount, onHide, services });
    const menuProps = useMenuBase({ state, services, ref, ...restProps });
    return (<MenuStateProvider state={state} services={services}>
            <TypeToRefineContext services={services}>
                <MenuPresentation {...menuProps} services={services} className={withHighlightSol(cx("Menu", className), { type: "core" })}>
                    {children}
                </MenuPresentation>
            </TypeToRefineContext>
        </MenuStateProvider>);
});
Menu.displayName = "Menu";
