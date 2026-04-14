import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesOptions, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import { useTagName } from "asana/web/ui/util/use_tag_name";
import React from "react";
type ImageElementName = "img" | "div";
const defaultElement = "img" as const;
type DefaultElement = typeof defaultElement;
export interface ImageBaseOptions<T extends ImageElementName = DefaultElement> extends TypesOptions<T> {
    services: UiServiceSet;
}
export type ImageBaseProps<T extends ImageElementName = DefaultElement> = TypesProps<ImageBaseOptions<T>>;
export const ImageBase: Types<ImageBaseOptions> = createComponent<ImageBaseOptions>(props => {
    const htmlProps = useImageBase(props);
    return <Base {...htmlProps}/>;
});
ImageBase.displayName = "ImageBase";
export const useImageBase: TypesHook<ImageBaseOptions> = createHook<ImageBaseOptions>(({ services, as = defaultElement, ref: refProp, ...props }) => {
    const ref = React.useRef<HTMLImageElement>(null);
    const tagName = useTagName(ref, as);
    const isNativeImage = React.useMemo(() => !!tagName && tagName === "img", [tagName]);
    const commonAttrs = {
        ...props,
        services,
        as,
        ref: mergeRefs([ref, refProp]),
    };
    const divAsRoleImgAttrs = {
        ...commonAttrs,
        role: "img",
    };
    const nativeImageAttrs = commonAttrs;
    return isNativeImage ? nativeImageAttrs : divAsRoleImgAttrs;
});
