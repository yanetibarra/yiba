import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import { useTagName } from "asana/web/ui/util/use_tag_name";
import React from "react";
const defaultElement = "nav";
type DefaultElement = typeof defaultElement;
export interface NavBaseOptions<T extends TypesAs = DefaultElement> extends TypesOptions<T> {
    services: UiServiceSet;
    "aria-label": string;
}
export type NavBaseProps<T extends TypesAs = DefaultElement> = TypesProps<NavBaseOptions<T>>;
export const useNavBase: TypesHook<NavBaseOptions> = createHook<NavBaseOptions>(({ services, as = defaultElement, ref: refProp, ...domProps }) => {
    const ref = React.useRef<HTMLElement>(null);
    const tagName = useTagName(ref, as);
    const isNativeNav = React.useMemo(() => !!tagName && tagName === "nav", [tagName]);
    const navProps = isNativeNav
        ? {}
        : {
            "role": "navigation",
        };
    return {
        as,
        ref: mergeRefs([ref, refProp]),
        ...domProps,
        ...navProps,
    };
});
export const NavBase: Types<NavBaseOptions> = createComponent<NavBaseOptions>(props => {
    const htmlProps = useNavBase(props);
    return <Base as="nav" {...htmlProps}/>;
});
NavBase.displayName = "NavBase";
