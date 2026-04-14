import { type MenuAnchorButtonProps, type MenuAnchorMenuProps, MenuAnchor, } from "asana/web/ui/menus/util/menu_anchor";
import * as Enzyme from "enzyme";
export function getMenuRenderProp(wrapper: Enzyme.ReactWrapper): (menuProps: MenuAnchorMenuProps) => React.ReactElement<{}> {
    return wrapper.find(MenuAnchor).props().renderMenu;
}
export function getButtonRenderProp(wrapper: Enzyme.ReactWrapper): (buttonProps: MenuAnchorButtonProps) => React.ReactElement<{}> {
    return wrapper.find(MenuAnchor).props().renderButton;
}
export function renderMenu(wrapper: Enzyme.ReactWrapper, menuPropsOverrides?: Partial<MenuAnchorMenuProps>): Enzyme.ReactWrapper<{}, any> {
    return Enzyme.mount(getMenuRenderProp(wrapper)({
        onHide: () => { },
        ...menuPropsOverrides,
    }));
}
export function renderButton(wrapper: Enzyme.ReactWrapper, buttonPropsOverride?: Partial<MenuAnchorButtonProps>): Enzyme.ReactWrapper<{}, any> {
    return Enzyme.mount(getButtonRenderProp(wrapper)({
        "aria-expanded": false,
        "aria-haspopup": "menu",
        onClick: () => { },
        ...buttonPropsOverride,
    }));
}
