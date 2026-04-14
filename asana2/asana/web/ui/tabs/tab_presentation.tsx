import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { Typography } from "asana/web/ui/typography/typography";
import cx from "asana/web/ui/util/class_names";
import React from "react";
interface BaseProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    isSelected: boolean;
}
interface PropsWithLabel extends BaseProps {
    label: string;
    children?: never;
}
interface PropsWithChildren extends BaseProps {
    label?: never;
    children: React.ReactNode;
}
export type TabPresentationProps = PropsWithLabel | PropsWithChildren;
export const TabPresentation: React.ForwardRefComponent<HTMLDivElement, TabPresentationProps> = React.forwardRef<HTMLDivElement, TabPresentationProps>(({ children, className, isSelected, label, ...domProps }, ref) => {
    return (<div className={withHighlightSol(cx({
            "TabPresentation--isSelected": isSelected,
        }, cx("TabPresentation", className)), { type: "buildingBlock" })} ref={ref} {...domProps}>
                    {label ? (<Typography fontWeight="medium" size="medium">
                            {label}
                        </Typography>) : (children)}
                </div>);
});
TabPresentation.displayName = "TabPresentation";
