import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import { useTagName } from "asana/web/ui/util/use_tag_name";
import React from "react";
type DefaultElement = "main";
export interface MainBaseOptions<T extends TypesAs = DefaultElement> extends TypesOptions<T> {
}
export type MainBaseProps<T extends TypesAs = DefaultElement> = TypesProps<MainBaseOptions<T>>;
export const useMainBase: TypesHook<MainBaseOptions> = createHook<MainBaseOptions>(({ as: asProp = "main", ref: refProp, ...props }) => {
    const ref = React.useRef<HTMLElement>(null);
    const as = asProp;
    const tagName = useTagName(ref, as);
    const isNativeMain = React.useMemo(() => !!tagName && tagName === "main", [tagName]);
    return {
        as,
        ...props,
        ...(!isNativeMain && {
            role: "main",
        }),
        ref: mergeRefs([ref, refProp]),
    };
});
export const MainBase: Types<MainBaseOptions> = createComponent<MainBaseOptions>(props => {
    const htmlProps = useMainBase(props);
    return <Base as={props.as ?? "main"} {...htmlProps}/>;
});
MainBase.displayName = "MainBase";
