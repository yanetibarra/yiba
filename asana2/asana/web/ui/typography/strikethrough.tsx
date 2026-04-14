import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { useStrikethroughBase } from "asana/web/ui/typography/base/strikethrough_base";
import { TypographyPresentation, type TypographyPresentationProps, } from "asana/web/ui/typography/presentation/typography_presentation";
import React from "react";
export interface StrikethroughProps extends React.HTMLAttributes<HTMLSpanElement> {
    className?: string;
    color?: TypographyPresentationProps["color"];
    fontWeight?: TypographyPresentationProps["fontWeight"];
    overflow?: TypographyPresentationProps["overflow"];
    size?: TypographyPresentationProps["size"];
    children: React.ReactNode;
    services: UiServiceSet;
}
export const Strikethrough: React.ForwardRefComponent<HTMLSpanElement, StrikethroughProps> = React.forwardRef(({ color, fontWeight, overflow, size, children, services, className, ...domProps }, ref) => {
    const strikethroughProps = useStrikethroughBase({
        ...domProps,
        as: "span",
        services,
        children,
        ref,
    });
    return (<TypographyPresentation {...strikethroughProps} className={withHighlightSol(className)} color={color} fontWeight={fontWeight} overflow={overflow} size={size} textDecoration="lineThrough"/>);
});
Strikethrough.displayName = "Strikethrough";
