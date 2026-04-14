import { TypographyPresentation, type TypographyPresentationProps as GenericTypographyPresentationProps, } from "asana/web/ui/typography/presentation/typography_presentation";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
type TypographyPresentationProps = GenericTypographyPresentationProps<"div">;
export interface BlockTextProps extends React.HTMLAttributes<HTMLDivElement> {
    align?: TypographyPresentationProps["align"];
    color?: TypographyPresentationProps["color"];
    fontWeight?: TypographyPresentationProps["fontWeight"];
    maxLines?: TypographyPresentationProps["maxLines"];
    size?: TypographyPresentationProps["size"];
    whiteSpace?: TypographyPresentationProps["whiteSpace"];
    wrapStyle?: TypographyPresentationProps["wrapStyle"];
    children?: React.ReactNode;
}
export const BlockText: React.ForwardRefComponent<HTMLDivElement, BlockTextProps> = pureComponent(React.forwardRef(({ align, color, fontWeight, maxLines, size, whiteSpace, wrapStyle, children, ...domProps }, ref) => {
    return (<TypographyPresentation {...domProps} as="div" ref={ref} align={align} color={color} fontWeight={fontWeight} maxLines={maxLines} size={size} whiteSpace={whiteSpace} wrapStyle={wrapStyle}>
                    {children}
                </TypographyPresentation>);
}));
BlockText.displayName = "BlockText";
