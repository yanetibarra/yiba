import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useMenuItemBase, type MenuItemBaseProps } from "asana/web/ui/menus/base/menu_item_base";
import type { MenuState } from "asana/web/ui/menus/composite_context_providers/menu_state";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import type * as React from "react";
export interface MenuItemRadioBaseProps extends Omit<MenuItemBaseProps, "onItemFound"> {
    services: UiServiceSet;
    state: MenuState;
    onItemSelect?: () => void;
    isSelected: boolean;
    searchableTerm: string | null;
}
export const useMenuItemRadioBase = ({ state, isSelected, onItemSelect, searchableTerm, id: idProp, onClick: onClickProp, onKeyDown: onKeyDownProp, services, ref, ...otherProps }: MenuItemRadioBaseProps) => {
    const defaultId = useUniqueId();
    const id = idProp ?? defaultId;
    const onClick = (event: React.MouseEvent<HTMLDivElement>) => {
        onClickProp?.(event);
        onItemSelect?.();
        state.hideAll();
        event.preventDefault();
    };
    const onKeyDownFromPropsAndSelf = (event: React.KeyboardEvent<HTMLDivElement>) => {
        onKeyDownProp?.(event);
        if (event.key === " " || event.key === "Enter") {
            if (event.keyCode === 229 || event.nativeEvent?.isComposing) {
                return;
            }
            onItemSelect?.();
            if (event.key === "Enter") {
                state.hideAll();
            }
            event.preventDefault();
        }
    };
    const menuItemProps = useMenuItemBase({
        ...otherProps,
        searchableTerm,
        onItemFound: state.setActiveId,
        state,
        id,
        ref,
        onClick,
        onKeyDown: onKeyDownFromPropsAndSelf,
        services,
    });
    return { ...menuItemProps, role: "menuitemradio", "aria-checked": isSelected };
};
