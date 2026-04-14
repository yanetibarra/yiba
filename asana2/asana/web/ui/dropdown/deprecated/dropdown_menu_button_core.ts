import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { DropdownButtonButtonProps, DropdownButtonLogEvent, DeprecatedDropdownButton, Side, Align, } from "asana/web/ui/dropdown/deprecated/deprecated_dropdown_button";
import type { MenuScrollVerticalAlignment, MenuItemSize, MenuStyle, IMenu, DeprecatedMenu, } from "asana/web/ui/dropdown/deprecated/menu/deprecated_menu";
import { KeyCode } from "asana/web/util/event_helpers/index";
import type * as React from "react";
export interface CoreProps {
    button: React.ReactElement<ButtonProps>;
    className?: string;
    dropdownClassName?: string;
    menuClassName?: string;
    itemSize?: MenuItemSize;
    layerSide?: Side;
    layerAlign?: Align;
    menuStyle?: MenuStyle;
    alignmentOnMenuOpen?: MenuScrollVerticalAlignment;
    onDropdownOpen?: () => void;
    onDropdownClose?: (isClosedByDropdownContents: boolean) => void;
    logEvent?: DropdownButtonLogEvent;
    services: UiServiceSet;
}
export interface ButtonProps extends DropdownButtonButtonProps {
    onKeyDown?: React.KeyboardEventHandler;
}
export type { MenuScrollVerticalAlignment };
export const highlightItem = (index: number, dropdownButton: DeprecatedDropdownButton, menu: DeprecatedMenu, alignment?: MenuScrollVerticalAlignment): void => {
    if (dropdownButton.isDropdownVisible()) {
        menu.highlightItem(index, alignment);
    }
};
export const handleKeyboardShortcuts = (event: React.KeyboardEvent, dropdownButton: DeprecatedDropdownButton, menu: IMenu): void => {
    if (dropdownButton.isDropdownVisible()) {
        if (event.keyCode === KeyCode.ArrowUp) {
            event.preventDefault();
            event.stopPropagation();
            menu.highlightPrevious();
        }
        else if (event.keyCode === KeyCode.ArrowDown) {
            event.preventDefault();
            event.stopPropagation();
            menu.highlightNext();
        }
        else if (event.keyCode === KeyCode.Enter || event.key === " ") {
            event.preventDefault();
            event.stopPropagation();
            menu.selectHighlighted();
        }
        else if (event.keyCode === KeyCode.Escape || event.keyCode === KeyCode.Tab) {
            event.preventDefault();
            event.stopPropagation();
            dropdownButton.hideDropdown();
        }
    }
    else {
        if (event.keyCode === KeyCode.Spacebar ||
            event.keyCode === KeyCode.ArrowDown ||
            event.keyCode === KeyCode.Enter) {
            event.preventDefault();
            event.stopPropagation();
            dropdownButton.showDropdown();
        }
    }
};
