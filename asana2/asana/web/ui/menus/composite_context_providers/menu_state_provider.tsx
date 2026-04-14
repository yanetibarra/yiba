import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { MenuState } from "asana/web/ui/menus/composite_context_providers/menu_state";
import React from "react";
type MenuStateProviderValue = {
    state: MenuState;
};
export const menuCompositeContext: React.Context<MenuStateProviderValue | null> = React.createContext<MenuStateProviderValue | null>(null);
export interface MenuStateProviderProps {
    services: UiServiceSet;
    children?: React.ReactNode;
    state: MenuState;
}
export const MenuStateProvider: React.FC<MenuStateProviderProps> = ({ state, children }) => {
    return (<menuCompositeContext.Provider value={{ state }}>{children}</menuCompositeContext.Provider>);
};
MenuStateProvider.displayName = "MenuStateProvider";
export const useMenuStateProvider = (): MenuStateProviderValue | null => {
    return React.useContext(menuCompositeContext);
};
