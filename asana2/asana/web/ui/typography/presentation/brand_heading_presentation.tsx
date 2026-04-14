import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesHook, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { type HeadingSize, type TextFontWeight, type TypographyPresentationOptions, useTypographyPresentation, } from "asana/web/ui/typography/presentation/typography_presentation";
import cx from "asana/web/ui/util/class_names";
export type { HeadingSize as BrandHeadingPresentationSize };
const defaultElement = "span" as const;
type DefaultElement = typeof defaultElement;
export type BrandHeadingPresentationOptions<T extends TypesAs = DefaultElement> = Omit<TypographyPresentationOptions<T>, "size" | "fontFamily" | "fontWeight"> & {
    size?: HeadingSize;
    fontWeight?: TextFontWeight;
};
export type BrandHeadingPresentationProps<T extends TypesAs = DefaultElement> = TypesProps<BrandHeadingPresentationOptions<T>>;
export const BrandHeadingPresentation: Types<BrandHeadingPresentationOptions> = createComponent<BrandHeadingPresentationOptions>(({ as = defaultElement, ...props }) => {
    const htmlProps = useBrandHeadingPresentation({ as, ...props });
    return <Base {...htmlProps} as={as}/>;
});
BrandHeadingPresentation.displayName = "BrandHeadingPresentation";
export const useBrandHeadingPresentation: TypesHook<BrandHeadingPresentationOptions> = createHook<BrandHeadingPresentationOptions>(({ size, ...rest }) => {
    const typographyProps = useTypographyPresentation({
        ...rest,
        fontFamily: "ghost",
    });
    return {
        ...typographyProps,
        className: withHighlightSol(cx("BrandHeadingPresentation", size ? `BrandHeadingPresentation--${size}` : "", typographyProps.className), { type: "buildingBlock" }),
    };
});
