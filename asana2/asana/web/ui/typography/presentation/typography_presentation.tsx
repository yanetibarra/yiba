import { useSolPlaygroundTuningContext } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { capitalize } from "asana/web/util/string_helpers/index";
import React from "react";
export type Align = "center" | "left" | "right";
export type BodyTextSize = "small" | "medium" | "large" | "xlarge";
export type TextFontWeight = "light" | "normal" | "medium";
export type StrongTextFontWeight = "bold";
export type FontWeight = TextFontWeight | StrongTextFontWeight;
export type HeadingSize = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
export type Size = BodyTextSize | HeadingSize;
export type TextColor = "lightGray1" | "lightGray2" | "lightGray3" | "darkGray1" | "darkGray2" | "white" | "default" | "weak" | "disabled" | "foreground" | "lightAsset" | "success" | "danger" | "warning" | "upsell" | "selected" | "beta" | "primary" | "onHold" | "successStrong" | "dangerStrong" | "warningStrong" | "upsellStrong" | "selectedStrong" | "betaStrong" | "primaryStrong" | "onHoldStrong" | "inverse" | "inverseDark" | "inverseWeak" | "inverseDisabled" | "navigation" | "navigationWeak" | "copilotLandingScreen" | "copilotOutcome";
export type Overflow = "wrap" | "truncate";
export type NumericVariant = "normal" | "tabular";
export type MaxLines = 1 | 2 | 3 | 4 | 5 | 6;
export type WrapStyle = "pretty";
export type FontFamily = "ghost";
export type TextDecoration = "lineThrough";
export type WhiteSpace = "nowrap" | "pre" | "preLine" | "preWrap" | "breakSpaces";
export type MakeClassNameProps = {
    align?: Align;
    color?: TextColor;
    fontWeight?: FontWeight;
    overflow?: Overflow;
    maxLines?: MaxLines;
    wrapStyle?: WrapStyle;
    textDecoration?: TextDecoration;
    size?: Size;
    numericVariant?: NumericVariant;
    whiteSpace?: WhiteSpace;
    fontFamily?: FontFamily;
};
export type TypographyPresentationProps<T extends TypesAs = DefaultElement> = TypesProps<TypographyPresentationOptions<T>>;
export type TypographyPresentationOptions<T extends TypesAs = DefaultElement> = TypesOptions<T> & MakeClassNameProps;
const defaultElement = "span" as const;
type DefaultElement = typeof defaultElement;
export const TypographyPresentation: Types<TypographyPresentationOptions> = createComponent<TypographyPresentationOptions>(({ as = defaultElement, ...props }) => {
    const htmlProps = useTypographyPresentation({ as, ...props });
    return <Base {...htmlProps} as={as}/>;
});
TypographyPresentation.displayName = "TypographyPresentation";
export const useTypographyPresentation: TypesHook<TypographyPresentationOptions> = createHook<TypographyPresentationOptions>(({ className, color, overflow, maxLines, size, fontWeight, align, numericVariant, children, whiteSpace, wrapStyle, textDecoration, fontFamily, ...domProps }) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    const ownClassName = makeClassName({
        color,
        overflow,
        maxLines,
        size,
        fontWeight,
        align,
        numericVariant,
        whiteSpace,
        wrapStyle,
        textDecoration,
        fontFamily,
    });
    return {
        className: withHighlightSol(cx({
            "TypographyPresentation--playgroundTextBigger": !!solPlaygroundTuningContext?.text,
            "TypographyPresentation--playgroundBrandFonts": !!solPlaygroundTuningContext?.brandFonts,
        }, ownClassName, className), { type: "buildingBlock" }),
        children,
        ...domProps,
    };
});
const makeClassName = ({ color, overflow, maxLines, size, fontWeight, align, numericVariant, whiteSpace, wrapStyle, textDecoration, fontFamily, }: MakeClassNameProps) => {
    return cx("TypographyPresentation", color ? `TypographyPresentation--color${capitalize(color)}` : "", maxLines ? `TypographyPresentation--maxLines${maxLines}` : "", overflow && !maxLines ? `TypographyPresentation--overflow${capitalize(overflow)}` : "", size ? `TypographyPresentation--${size}` : "", fontWeight ? `TypographyPresentation--fontWeight${capitalize(fontWeight)}` : "", align ? `TypographyPresentation--textAlign${capitalize(align)}` : "", numericVariant ? `TypographyPresentation--numericVariant${capitalize(numericVariant)}` : "", overflow !== "truncate" && wrapStyle
        ? `TypographyPresentation--wrapStyle${capitalize(wrapStyle)}`
        : "", whiteSpace ? `TypographyPresentation--whiteSpace${capitalize(whiteSpace)}` : "", textDecoration ? `TypographyPresentation--textDecoration${capitalize(textDecoration)}` : "", fontFamily ? `TypographyPresentation--fontFamily${capitalize(fontFamily)}` : "");
};
