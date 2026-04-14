import type { DrawerState } from "asana/web/ui/drawers/state/drawer_state";
import React, { useContext } from "react";
export const DrawerStateContext: React.Context<DrawerState | undefined> = React.createContext<DrawerState | undefined>(undefined);
export function useDrawerStateContext(): DrawerState {
    const state = useContext(DrawerStateContext);
    if (!state) {
        throw new Error("useDrawerStateContext must be used within a DrawerStateContext.Provider");
    }
    return state;
}
