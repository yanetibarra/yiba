import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesHTMLProps, TypesProps, Types, TypesHook, } from "asana/web/ui/base/types";
export const PresentationAria: Types<PresentationAriaOptions> = createComponent<PresentationAriaOptions>(props => {
    const htmlProps = usePresentationAria(props);
    return <Base {...htmlProps}/>;
});
PresentationAria.displayName = "PresentationAria";
export const usePresentationAria: TypesHook<PresentationAriaOptions> = createHook<PresentationAriaOptions>(props => {
    const attrs: TypesHTMLProps<PresentationAriaOptions> = {
        ...props,
        role: "presentation",
    };
    return attrs;
});
export type PresentationAriaOptions<T extends TypesAs = "div"> = TypesOptions<T>;
export type PresentationAriaProps<T extends TypesAs = "div"> = TypesProps<PresentationAriaOptions<T>>;
