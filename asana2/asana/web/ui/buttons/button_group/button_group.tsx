import { HStack } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
type ElementChild = React.ReactElement<{
    className?: string;
}>;
type FunctionChild = (injectedClass: string) => React.ReactNode;
type ValidChild = ElementChild | FunctionChild | null;
export interface ButtonGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    className?: string;
    children: ValidChild | ValidChild[];
}
export const ButtonGroup: React.ForwardRefComponent<HTMLDivElement, ButtonGroupProps> = React.forwardRef<HTMLDivElement, ButtonGroupProps>(({ className, children, ...domProps }, ref) => {
    const childrenArray = Array.isArray(children) ? children : [children];
    const nonNullChildren = childrenArray.filter(child => child !== null);
    return (<HStack className={withHighlightSol(cx(className, "ButtonGroup"))} {...domProps} ref={ref}>
                    {nonNullChildren.map((child, index) => {
            const hasMultipleChildren = nonNullChildren.length > 1;
            const notFirst = index !== 0;
            const notLast = index !== nonNullChildren.length - 1;
            const injectedClass = cx({
                "ButtonGroup-button--notFirst": hasMultipleChildren && notFirst,
                "ButtonGroup-button--notLast": hasMultipleChildren && notLast,
            }, "ButtonGroup-button");
            if (typeof child === "function") {
                return child(injectedClass);
            }
            return React.cloneElement(child, {
                key: child.key ?? index,
                className: cx(injectedClass, child.props.className),
            });
        })}
                </HStack>);
});
ButtonGroup.displayName = "ButtonGroup";
