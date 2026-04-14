import { defaultDrawerWidth, type DrawerWidthPxToken, type DrawerMaxWidth, type DrawerResponsiveMinWidth, } from "asana/web/ui/drawers/constants/drawer_constants";
import React from "react";
export type DrawerUiType = "overlay" | "push";
type DrawerWidthPercent = number;
export type DrawerUiPanelConfig = {
    type: "overlay";
    widthPx: DrawerWidthPxToken;
} | {
    type: "push";
    widthPercent: DrawerWidthPercent;
    maxWidth?: DrawerMaxWidth;
    minWidth?: DrawerResponsiveMinWidth;
};
export type DrawerUiContextValue = DrawerUiPanelConfig & {
    setValue: (config: DrawerUiPanelConfig) => void;
};
export const DrawerUiContext: React.Context<DrawerUiContextValue | null> = React.createContext<DrawerUiContextValue | null>(null);
export function useDrawerUiContext(): DrawerUiContextValue | null {
    return React.useContext(DrawerUiContext);
}
export function useDrawerUiState(): DrawerUiContextValue {
    const [type, setType] = React.useState<DrawerUiType>("overlay");
    const [width, setWidth] = React.useState<DrawerWidthPxToken>(defaultDrawerWidth);
    const [widthPercent, setWidthPercent] = React.useState<DrawerWidthPercent>(50);
    const [maxWidth, setMaxWidth] = React.useState<DrawerMaxWidth | undefined>(undefined);
    const [minWidth, setMinWidth] = React.useState<DrawerResponsiveMinWidth | undefined>(undefined);
    const setValue = React.useCallback((config: DrawerUiPanelConfig) => {
        if (config.type === "overlay") {
            setWidth(config.widthPx);
            setType("overlay");
        }
        else {
            setWidthPercent(config.widthPercent);
            setMaxWidth(config.maxWidth);
            setMinWidth(config.minWidth);
            setType("push");
        }
    }, []);
    return React.useMemo(() => {
        if (type === "overlay") {
            return {
                type: "overlay",
                widthPx: width,
                setValue,
            };
        }
        return {
            type: "push",
            widthPercent,
            maxWidth,
            minWidth,
            setValue,
        };
    }, [width, type, setValue, widthPercent, maxWidth, minWidth]);
}
