import { Spacing, useSolPlaygroundTuningContext, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { HStack, makeSpacer } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface DrawerHeaderLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    children: React.ReactNode;
    backButton?: React.ReactNode;
    closeButton?: React.ReactNode;
}
export const DrawerHeaderLayout: React.ForwardRefComponent<HTMLDivElement, DrawerHeaderLayoutProps> = pureComponent(React.forwardRef<HTMLDivElement, DrawerHeaderLayoutProps>(({ className, children, backButton, closeButton, ...domProps }, ref) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    return (<HStack {...domProps} ref={ref} align="center" gap="spacing-8" className={withHighlightSol(cx("DrawerHeaderLayout", {
            "DrawerHeaderLayout--spacingSmall": solPlaygroundTuningContext?.spacing === Spacing.Small,
            "DrawerHeaderLayout--spacingLarge": solPlaygroundTuningContext?.spacing === Spacing.Large,
        }, className), {
            type: "buildingBlock",
        })}>
                    {backButton}
                    <div className={makeSpacer()}>{children}</div>
                    {closeButton && <HStack gap="spacing-8">{closeButton}</HStack>}
                </HStack>);
}));
DrawerHeaderLayout.displayName = "DrawerHeaderLayout";
