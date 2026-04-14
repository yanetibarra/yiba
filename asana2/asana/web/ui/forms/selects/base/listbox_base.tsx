import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesHook } from "asana/web/ui/base/types";
import { useComposite, type CompositeOptions } from "asana/web/ui/composite/composite";
import type { ListboxState } from "asana/web/ui/forms/selects/composite_context_providers/listbox_state";
import { mergeProps } from "asana/web/ui/util/merge_props";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import { useEffectOnce } from "asana/web/ui/util/use_effect_once";
import React from "react";
type DefaultElement = "div";
type ListboxBaseOptions<T extends TypesAs = DefaultElement> = Omit<CompositeOptions<T>, "state"> & {
    services: UiServiceSet;
    state: ListboxState;
};
export const useListboxBase: TypesHook<ListboxBaseOptions> = createHook<ListboxBaseOptions>(({ state, ref, ...props }) => {
    const localRef = React.useRef<HTMLDivElement>(null);
    const focusContainerOnMount = state && state.activeId === null;
    useEffectOnce(() => {
        if (focusContainerOnMount) {
            localRef.current?.focus();
        }
    });
    const ownProps: React.HTMLAttributes<HTMLDivElement> = {
        role: "listbox",
        tabIndex: focusContainerOnMount ? -1 : undefined,
        onKeyDown: event => {
            if (!event.defaultPrevented) {
                if (event.key === "Escape" || event.key === "Tab") {
                    state.onHide();
                    event.preventDefault();
                }
            }
        },
    };
    const mergedRef = mergeRefs([ref, localRef]);
    const attr = useComposite({ ...ownProps, as: "div", ref: mergedRef, state });
    const mergedProps = mergeProps(props, attr);
    return mergedProps;
});
