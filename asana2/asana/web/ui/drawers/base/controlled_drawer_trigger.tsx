import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesHook } from "asana/web/ui/base/types";
import { useDisclosure, type DisclosureOptions } from "asana/web/ui/disclosure/disclosure";
import { useDisclosureState } from "asana/web/ui/disclosure/disclosure_state";
import { DRAWER_BASE_ATTRIBUTE, DRAWER_TRIGGER_ATTRIBUTE, } from "asana/web/ui/drawers/constants/drawer_constants";
import { useMergedRefs } from "asana/web/ui/util/merge_refs";
import { useOnValueChange } from "luna/web/react/use_on_value_change";
import React from "react";
export interface ControlledDrawerTriggerOptions<T extends TypesAs = "div"> extends Omit<DisclosureOptions<T>, "state" | "open"> {
    services: UiServiceSet;
    disableAutoFocus?: boolean;
    isOpen: boolean;
    setOpen: (isOpen: boolean) => void;
}
export const useControlledDrawerTrigger: TypesHook<ControlledDrawerTriggerOptions> = createHook<ControlledDrawerTriggerOptions>(({ as = "div", services, isOpen, setOpen, disableAutoFocus, ref: refProp, ...domProps }) => {
    const ownRef = React.useRef<HTMLElement>(null);
    useOnValueChange(isOpen, () => {
        if (!isOpen && !disableAutoFocus) {
            const wasFocusInDrawerOnClose = document.activeElement?.closest(`[${DRAWER_BASE_ATTRIBUTE}]`) !== null;
            if (wasFocusInDrawerOnClose) {
                ownRef.current?.focus();
            }
        }
    });
    const ref = useMergedRefs(ownRef, refProp);
    const disclosureState = useDisclosureState({
        open: isOpen,
        setOpen,
    });
    const disclosure = useDisclosure({
        ...domProps,
        as,
        [DRAWER_TRIGGER_ATTRIBUTE]: true,
        ref,
        state: disclosureState,
    });
    return disclosure;
});
