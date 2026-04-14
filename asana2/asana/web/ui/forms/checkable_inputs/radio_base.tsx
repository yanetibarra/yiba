import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesOptions, Types, TypesHook } from "asana/web/ui/base/types";
import { mergeProps } from "asana/web/ui/util/merge_props";
import * as UniqueId from "asana/web/ui/util/unique_id";
import React from "react";
export interface RadioBaseProps extends React.InputHTMLAttributes<HTMLInputElement> {
    id?: string;
    checked: boolean;
    name: string;
    onClick?: React.MouseEventHandler<HTMLInputElement>;
    onChange: React.ChangeEventHandler<HTMLInputElement>;
    services: UiServiceSet;
}
type Options = TypesOptions<"input"> & RadioBaseProps;
export const RadioBase: Types<Options> = createComponent<Options>(props => {
    const htmlProps = useRadio(props);
    return <Base {...htmlProps} as="input"/>;
});
RadioBase.displayName = "RadioBase";
export const useRadio: TypesHook<Options> = createHook<Options>(({ id, ref, ...props }) => {
    const defaultId = UniqueId.useUniqueId();
    const ownAttr = {
        id: id ?? defaultId,
        type: "radio",
        ref,
    };
    const { services, ...attr } = mergeProps(props, ownAttr);
    return attr;
});
