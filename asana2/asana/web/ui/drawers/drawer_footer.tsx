import { Spacing, useSolPlaygroundTuningContext, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { HStack } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface DrawerFooterProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
}
export const DrawerFooter: React.ForwardRefComponent<HTMLDivElement, DrawerFooterProps> = pureComponent(React.forwardRef<HTMLDivElement, DrawerFooterProps>(({ className, children, ...domProps }, ref) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    return (<HStack {...domProps} ref={ref} align="center" justify="end" gap="spacing-8" className={withHighlightSol(cx("DrawerFooter", {
            "DrawerFooter--spacingSmall": solPlaygroundTuningContext?.spacing === Spacing.Small,
            "DrawerFooter--spacingLarge": solPlaygroundTuningContext?.spacing === Spacing.Large,
        }, className), {
            type: "core",
        })}>
                        {children}
                    </HStack>);
}));
DrawerFooter.displayName = "DrawerFooter";
