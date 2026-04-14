import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import { useTagName } from "asana/web/ui/util/use_tag_name";
import React from "react";
export type HeadingBaseHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingBaseHeadingElement = `h${HeadingBaseHeadingLevel}`;
export const headingElementRegex: RegExp = /^h\d$/;
export const DEFAULT_LEVEL = 2;
export const useHeadingBase: TypesHook<HeadingBaseOptions> = createHook<HeadingBaseOptions>(({ level: levelProp, as: asProp, ref: refProp, ...props }) => {
    const ref = React.useRef<HTMLHeadingElement>(null);
    const level = levelProp ?? props["aria-level"] ?? DEFAULT_LEVEL;
    const as = asProp ?? (`h${level}` as const);
    const tagName = useTagName(ref, as);
    const isNativeHeading = React.useMemo(() => !!tagName && headingElementRegex.test(tagName), [tagName]);
    return {
        as,
        ...props,
        ...(!isNativeHeading && {
            role: "heading",
            "aria-level": level,
        }),
        ref: mergeRefs([ref, refProp]),
    };
});
export const HeadingBase: Types<HeadingBaseOptions> = createComponent<HeadingBaseOptions>(props => {
    const htmlProps = useHeadingBase(props);
    return <Base {...htmlProps}/>;
});
HeadingBase.displayName = "HeadingBase";
export type HeadingBaseOptions<T extends TypesAs = HeadingBaseHeadingElement> = TypesOptions<T> & {
    level?: HeadingBaseHeadingLevel;
};
export type HeadingBaseProps<T extends TypesAs = HeadingBaseHeadingElement> = TypesProps<HeadingBaseOptions<T>>;
