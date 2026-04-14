import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { ListboxState } from "asana/web/ui/forms/selects/composite_context_providers/listbox_state";
import React from "react";
type SelectStateProviderValue = {
    state: ListboxState;
};
export const selectCompositeContext: React.Context<SelectStateProviderValue | null> = React.createContext<SelectStateProviderValue | null>(null);
export interface SelectStateProviderProps {
    services: UiServiceSet;
    children?: React.ReactNode;
    state: ListboxState;
}
export const SelectStateProvider: React.FC<SelectStateProviderProps> = ({ state, children }) => {
    return (<selectCompositeContext.Provider value={{ state }}>
            {children}
        </selectCompositeContext.Provider>);
};
SelectStateProvider.displayName = "SelectStateProvider";
export const useSelectStateProvider = (): SelectStateProviderValue | null => {
    return React.useContext(selectCompositeContext);
};
