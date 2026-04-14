import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type * as ModalPropTypes from "asana/web/ui/modal/modal_core/interfaces/modal_prop_types";
import React from "react";
export const MODAL_BREAKPOINT_MAX_WIDTHS = {
    xsmall: 480,
    small: 752,
    medium: 992,
    large: 1232,
};
function minSize(size1: ModalPropTypes.ModalWrapperSize, size2: ModalPropTypes.ModalWrapperSize) {
    const SizesList = ["xsmall", "small", "medium", "large", "xlarge"];
    return SizesList.indexOf(size1) < SizesList.indexOf(size2) ? size1 : size2;
}
function breakpointOfWidth(pageWidth: number, defaultSize: ModalPropTypes.ModalWrapperSize, services: UiServiceSet) {
    let maxTheoreticalSize: ModalPropTypes.ModalWrapperSize;
    if (pageWidth <= MODAL_BREAKPOINT_MAX_WIDTHS.xsmall) {
        maxTheoreticalSize = "xsmall";
    }
    else if (pageWidth <= MODAL_BREAKPOINT_MAX_WIDTHS.small) {
        maxTheoreticalSize = "small";
    }
    else if (pageWidth <= MODAL_BREAKPOINT_MAX_WIDTHS.medium) {
        maxTheoreticalSize = "medium";
    }
    else if (pageWidth <= MODAL_BREAKPOINT_MAX_WIDTHS.large) {
        maxTheoreticalSize = "large";
    }
    else {
        maxTheoreticalSize = "xlarge";
    }
    return minSize(defaultSize, maxTheoreticalSize);
}
interface ContextType {
    breakpoint: ModalPropTypes.ModalWrapperSize | null;
}
const ModalBreakpointContextReactContext = React.createContext<ContextType>({
    breakpoint: null,
});
export interface ModalBreakpointContextProps {
    defaultSize: ModalPropTypes.ModalWrapperSize;
    isResponsive?: boolean;
    children?: React.ReactNode;
    services: UiServiceSet;
}
export const ModalBreakpointContext: React.FC<ModalBreakpointContextProps> = ({ services, defaultSize, isResponsive, children, }) => {
    const startingValue = isResponsive
        ? breakpointOfWidth(services.window.innerWidth(), defaultSize, services)
        : defaultSize;
    const [breakpoint, setBreakpoint] = React.useState<ModalPropTypes.ModalWrapperSize>(startingValue);
    React.useEffect(() => {
        const listener = services.window.addEventListener("resize", () => {
            if (!isResponsive) {
                setBreakpoint(defaultSize);
            }
            else {
                setBreakpoint(breakpointOfWidth(services.window.innerWidth(), defaultSize, services));
            }
        });
        return () => listener.release();
    }, [services, defaultSize, isResponsive, setBreakpoint]);
    return (<ModalBreakpointContextReactContext.Provider value={{ breakpoint }}>
            {children}
        </ModalBreakpointContextReactContext.Provider>);
};
ModalBreakpointContext.displayName = "ModalBreakpointContext";
export const useModalBreakpointContext = (): ContextType => React.useContext(ModalBreakpointContextReactContext);
