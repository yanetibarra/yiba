import React from "react";
export const TooltipAnchorContextReactContext: React.Context<boolean> = React.createContext<boolean>(false);
export const TooltipAnchorContext: React.FC<{
    children?: React.ReactNode;
}> = ({ children }) => {
    return (<TooltipAnchorContextReactContext.Provider value>
            {children}
        </TooltipAnchorContextReactContext.Provider>);
};
TooltipAnchorContext.displayName = "TooltipAnchorContext";
export const useTooltipAnchorContext = (): boolean => {
    return React.useContext(TooltipAnchorContextReactContext);
};
