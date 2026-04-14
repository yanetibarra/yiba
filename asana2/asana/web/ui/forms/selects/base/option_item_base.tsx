import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useFocusReturnItem } from "asana/web/ui/a11y/focus_return/focus_return_item";
import { createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesHTMLProps, TypesProps, TypesHook } from "asana/web/ui/base/types";
import { type CompositeItemOptions, useCompositeItem } from "asana/web/ui/composite/composite_item";
import { useFocusableContext } from "asana/web/ui/focusable_context/focusable_context";
import type { ListboxState } from "asana/web/ui/forms/selects/composite_context_providers/listbox_state";
import { mergeProps } from "asana/web/ui/util/merge_props";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import { useTypeToRefineItem } from "asana/web/ui/util/type_to_refine/use_type_to_refine_item";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import React from "react";
type DefaultElement = "div";
export type OptionItemBaseOptions<T extends TypesAs = DefaultElement> = Omit<CompositeItemOptions<T>, "state"> & {
    services: UiServiceSet;
    isDisabled?: boolean;
    state: ListboxState;
    isSelected?: boolean;
    onItemSelect?: () => void;
    searchableTerm: string | null;
    onItemFound: (id: string) => void;
};
export type OptionItemBaseProps<T extends TypesAs = DefaultElement> = TypesProps<OptionItemBaseOptions<T>>;
export const useOptionItemBase: TypesHook<OptionItemBaseOptions> = createHook<OptionItemBaseOptions>(({ state, onItemSelect, isSelected = false, isDisabled = false, services, searchableTerm, onItemFound, as = "div", id: idProp, ref: refProp, ...props }) => {
    const defaultId = useUniqueId();
    const id = idProp ?? defaultId;
    const focusableContext = useFocusableContext();
    const { ref: focusReturnItemRef, ...focusReturnItemDomProps } = useFocusReturnItem() || {};
    const { selectionType, onHide } = state;
    const onClick = React.useCallback(() => {
        onItemSelect?.();
        if (selectionType === "single") {
            onHide();
        }
    }, [onItemSelect, selectionType, onHide]);
    const ownProps: TypesHTMLProps<{
        as: "div";
    }> = {
        role: "option",
        id,
        onClick,
    };
    const mergedProps = mergeProps(focusableContext?.domProps ?? {}, focusReturnItemDomProps ?? {}, props, ownProps);
    const mergedRef = mergeRefs([
        focusableContext?.focusableRef,
        focusReturnItemRef,
        refProp,
    ]);
    let htmlProps = useCompositeItem({
        ...mergedProps,
        as,
        state,
        "aria-selected": isSelected,
        disabled: isDisabled,
        accessibleWhenDisabled: true,
        autoFocus: state.activeId === id,
        ref: mergedRef,
    });
    htmlProps = useTypeToRefineItem({
        ...htmlProps,
        as,
        searchableTerm,
        onItemFound,
        services,
    });
    return htmlProps;
});
