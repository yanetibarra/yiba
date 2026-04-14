import { FocusReturnContextReactContext } from "asana/web/ui/a11y/focus_return/focus_return_region";
import React from "react";
export type FocusReturnerProps = {
    returnFocus: () => void;
    cancelNextFocusReturn: () => void;
};
export const useFocusReturner = (): Partial<FocusReturnerProps> => {
    const context = React.useContext(FocusReturnContextReactContext);
    return React.useMemo(() => {
        if (!context) {
            return {};
        }
        return {
            returnFocus: context.returnFocus,
            cancelNextFocusReturn: context.cancelNextFocusReturn,
        };
    }, [context]);
};
