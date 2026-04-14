import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesOptions, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
import { useCommand } from "asana/web/ui/command/command";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import * as UniqueId from "asana/web/ui/util/unique_id";
import { useTagName } from "asana/web/ui/util/use_tag_name";
import React from "react";
type CheckboxElementName = "input" | "div";
const defaultElement = "input" as const;
type DefaultElement = typeof defaultElement;
export interface CheckboxBaseOptions<T extends CheckboxElementName = DefaultElement> extends TypesOptions<T> {
    id?: string;
    checked: boolean;
    isIndeterminate?: boolean;
    services: UiServiceSet;
    disabled?: boolean;
}
export type CheckboxBaseProps<T extends CheckboxElementName = DefaultElement> = TypesProps<CheckboxBaseOptions<T>>;
export const CheckboxBase: Types<CheckboxBaseOptions> = createComponent<CheckboxBaseOptions>(props => {
    const htmlProps = useCheckboxBase(props);
    return <Base {...htmlProps}/>;
});
CheckboxBase.displayName = "CheckboxBase";
export const useCheckboxBase: TypesHook<CheckboxBaseOptions> = createHook<CheckboxBaseOptions>(({ id: idProp, checked, isIndeterminate, services, disabled, as = defaultElement, ref: refProp, ...props }) => {
    const defaultId = UniqueId.useUniqueId();
    const id = idProp ?? defaultId;
    const ref = React.useRef<HTMLInputElement>(null);
    const tagName = useTagName(ref, as);
    const isNativeInput = React.useMemo(() => !!tagName && tagName === "input", [tagName]);
    const commandAttr = useCommand({
        ...props,
        id,
        "aria-checked": checked,
        services,
        disabled,
        as,
        ref: mergeRefs([ref, refProp]),
        clickOnEnter: false,
        clickOnSpace: true,
        role: "checkbox",
    });
    const nativeInputAttr = {
        ...props,
        id,
        checked,
        disabled,
        as,
        ref: mergeRefs([ref, refProp, el => el && (el.indeterminate = !!isIndeterminate)]),
        type: "checkbox",
    };
    return isNativeInput ? nativeInputAttr : commandAttr;
});
