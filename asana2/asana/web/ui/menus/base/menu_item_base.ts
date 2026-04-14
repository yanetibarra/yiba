import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useFocusReturnItem } from "asana/web/ui/a11y/focus_return/focus_return_item";
import { createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesHTMLProps, TypesProps, TypesHook } from "asana/web/ui/base/types";
import { type CompositeItemOptions, useCompositeItem } from "asana/web/ui/composite/composite_item";
import { useFocusableContext } from "asana/web/ui/focusable_context/focusable_context";
import type { MenuState } from "asana/web/ui/menus/composite_context_providers/menu_state";
import { mergeProps } from "asana/web/ui/util/merge_props";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import { useTypeToRefineItem } from "asana/web/ui/util/type_to_refine/use_type_to_refine_item";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import type React from "react";
type DefaultElement = "div";
export type MenuItemBaseOptions<T extends TypesAs = DefaultElement> = Omit<CompositeItemOptions<T>, "state"> & {
    services: UiServiceSet;
    isDisabled?: boolean;
    state: MenuState;
    searchableTerm: string | null;
    onItemFound: (id: string) => void;
};
export type MenuItemBaseProps<T extends TypesAs = DefaultElement> = TypesProps<MenuItemBaseOptions<T>>;
export const useMenuItemBase: TypesHook<MenuItemBaseOptions> = createHook<MenuItemBaseOptions>(({ state, isDisabled = false, services, searchableTerm, onItemFound, as = "div", id: idProp, ref, ...props }) => {
    const defaultId = useUniqueId();
    const id = idProp ?? defaultId;
    const focusableContext = useFocusableContext();
    const { ref: focusReturnItemRef, ...focusReturnItemDomProps } = useFocusReturnItem() || {};
    const ownProps: TypesHTMLProps<MenuItemBaseOptions> = {
        role: "menuitem",
        id,
        onMouseEnter: () => {
            state.setLastHoveredId(id);
        },
        onClick: (event: React.MouseEvent<HTMLDivElement>) => {
            if (!event.defaultPrevented) {
                state.hideAll();
            }
        },
        onKeyDown: event => {
            if (!event.defaultPrevented) {
                if (event.key === "Tab" || event.key === "Escape") {
                    state.hide();
                    event.preventDefault();
                }
            }
        },
    };
    const mergedProps = mergeProps(focusableContext?.domProps ?? {}, focusReturnItemDomProps ?? {}, props, ownProps);
    const mergedRef = mergeRefs([focusableContext?.focusableRef, focusReturnItemRef, ref]);
    let htmlProps = useCompositeItem({
        ...mergedProps,
        ref: mergedRef,
        as,
        state,
        disabled: isDisabled,
        accessibleWhenDisabled: true,
        autoFocus: state.activeId === id,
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
