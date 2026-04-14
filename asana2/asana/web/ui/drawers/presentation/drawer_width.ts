import { type DrawerMaxWidth, type DrawerMinWidth, type DrawerWidthPxToken, defaultDrawerWidth, } from "asana/web/ui/drawers/constants/drawer_constants";
import { useDrawerUiContext } from "asana/web/ui/drawers/presentation/drawer_ui_context";
export const DrawerWidthToPx = {
    "sizing-360": 360,
    "sizing-480": 480,
    "sizing-640": 640,
} as const;
const useDrawerWidth = (width?: DrawerWidthPxToken): number => {
    const maybeUiContext = useDrawerUiContext();
    return width
        ? DrawerWidthToPx[width]
        : maybeUiContext?.type === "overlay"
            ? DrawerWidthToPx[maybeUiContext.widthPx]
            : DrawerWidthToPx[defaultDrawerWidth];
};
export const useDrawerWidthClassName = (baseClassName: string, width?: DrawerWidthPxToken): string => {
    const resolvedWidth = useDrawerWidth(width);
    const widthClassName = `${baseClassName}--width${resolvedWidth}`;
    return widthClassName;
};
export const calculatePushDrawerWidthCss = (widthPercent: number, minWidthPx?: DrawerMinWidth, maxWidthPx?: DrawerMaxWidth): string => {
    const percent = `${widthPercent}%`;
    const hasMin = minWidthPx !== undefined;
    const hasMax = maxWidthPx !== undefined;
    if (hasMin && hasMax) {
        return `clamp(${minWidthPx}px, ${percent}, ${maxWidthPx}px)`;
    }
    else if (hasMin) {
        return `max(${minWidthPx}px, ${percent})`;
    }
    else if (hasMax) {
        return `min(${percent}, ${maxWidthPx}px)`;
    }
    return percent;
};
