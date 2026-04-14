import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export interface HelperTextLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    description: React.ReactNode;
    children: React.ReactNode;
}
export const HelperTextLayout: React.ForwardRefComponent<HTMLDivElement, HelperTextLayoutProps> = React.forwardRef(({ className, description, children, ...domProps }, ref) => {
    return (<VStack ref={ref} gap="spacing-4" className={withHighlightSol(className, {
            type: "buildingBlock",
        })} {...domProps}>
                {children}
                {description}
            </VStack>);
});
HelperTextLayout.displayName = "HelperTextLayout";
