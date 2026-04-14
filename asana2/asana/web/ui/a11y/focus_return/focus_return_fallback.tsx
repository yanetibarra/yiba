import { FocusReturnContextReactContext } from "asana/web/ui/a11y/focus_return/focus_return_region";
import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import React from "react";
type FocusReturnFallbackProps = React.AriaAttributes & {
    label: string;
};
export const FocusReturnFallback: React.ForwardRefComponent<HTMLDivElement, FocusReturnFallbackProps> = React.forwardRef<HTMLDivElement, FocusReturnFallbackProps>(({ label, ...ariaProps }, ref) => {
    const context = React.useContext(FocusReturnContextReactContext);
    if (!context) {
        throw new Error("FocusReturnFallback must be used within a FocusReturnRegion");
    }
    const combinedRef = (instance: HTMLDivElement | null) => {
        context.registerFallback(instance);
        if (typeof ref === "function") {
            ref(instance);
        }
        else if (ref) {
            ref.current = instance;
        }
    };
    return (<ScreenReaderOnly {...ariaProps} ref={combinedRef} tabIndex={-1}>
            {label}
        </ScreenReaderOnly>);
});
FocusReturnFallback.displayName = "FocusReturnFallback";
