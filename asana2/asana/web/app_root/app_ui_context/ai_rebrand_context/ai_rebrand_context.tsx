import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import React from "react";
export const AiRebrandContextReactContext: React.Context<boolean> = React.createContext<boolean>(false);
export interface AiRebrandContextProps {
    children: React.ReactNode;
    services: UiServiceSet;
}
export const AiRebrandContext: React.FC<AiRebrandContextProps> = ({ children, services }) => {
    const isAiRebrandEnabled = services.experiments.enabled("ai_2026_branding_adjustment");
    return (<AiRebrandContextReactContext.Provider value={isAiRebrandEnabled}>
            {children}
        </AiRebrandContextReactContext.Provider>);
};
AiRebrandContext.displayName = "AiRebrandContext";
export const useAiRebrandContext = (): boolean => {
    return React.useContext(AiRebrandContextReactContext);
};
