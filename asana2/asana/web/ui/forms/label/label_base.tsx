import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import { useTagName } from "asana/web/ui/util/use_tag_name";
import React from "react";
type DefaultElement = "label";
export const useLabelBase: TypesHook<LabelBaseOptions> = createHook<LabelBaseOptions>(({ services, as, htmlFor, ref: refProp, ...props }) => {
    const ref = React.useRef<HTMLElement>(null);
    const tagName = useTagName(ref, as);
    const isNativeLabel = React.useMemo(() => !!tagName && tagName === "label", [tagName]);
    return {
        as,
        ...props,
        ...(isNativeLabel && {
            htmlFor,
        }),
        ...(!!htmlFor && {
            onClick: event => {
                services.document.getElementById(htmlFor)?.focus?.();
                props.onClick?.(event);
            },
        }),
        ref: mergeRefs([ref, refProp]),
    };
});
export const LabelBase: Types<LabelBaseOptions> = createComponent<LabelBaseOptions>(({ as = "label", ...props }) => {
    const htmlProps = useLabelBase({ as, ...props });
    return <Base {...htmlProps} as={as}/>;
});
LabelBase.displayName = "LabelBase";
export type LabelBaseOptions<T extends TypesAs = DefaultElement> = TypesOptions<T> & {
    htmlFor?: string;
    services: UiServiceSet;
};
export type LabelBaseProps<T extends TypesAs = DefaultElement> = TypesProps<LabelBaseOptions<T>>;
