import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesOptions, TypesProps } from "asana/web/ui/base/types";
import { HStack } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { useTypographyPresentation, type TypographyPresentationOptions, } from "asana/web/ui/typography/presentation/typography_presentation";
export type LabelPresentationOptions<T extends TypesAs = "label"> = TypesOptions<T> & {
    overflow?: TypographyPresentationOptions<T>["overflow"];
};
export type LabelPresentationProps<T extends TypesAs = "label"> = TypesProps<LabelPresentationOptions<T>>;
export const LabelPresentation: Types<LabelPresentationOptions> = createComponent<LabelPresentationOptions>(({ as = "label", className, ...props }) => {
    const typographyPresentation = useTypographyPresentation({
        ...props,
        className: withHighlightSol(className, { type: "buildingBlock" }),
        as,
        size: "small",
        color: "weak",
        fontWeight: "medium",
    });
    return <HStack {...typographyPresentation} as={as} align="center"/>;
});
LabelPresentation.displayName = "LabelPresentation";
