import { type ControlledSelectAnchorButtonProps, type ControlledSelectAnchorSelectProps, ControlledSelectAnchor, } from "asana/web/ui/forms/selects/util/controlled_select_anchor";
import * as Enzyme from "enzyme";
import type * as React from "react";
export function getSelectRenderProp(wrapper: Enzyme.ReactWrapper): (selectProps: ControlledSelectAnchorSelectProps) => React.ReactElement<{}> {
    return wrapper.find(ControlledSelectAnchor).props().renderSelect;
}
export function getButtonRenderProp(wrapper: Enzyme.ReactWrapper): (buttonProps: ControlledSelectAnchorButtonProps) => React.ReactElement<{}> {
    return wrapper.find(ControlledSelectAnchor).props().renderButton;
}
export function renderSelect(wrapper: Enzyme.ReactWrapper, selectPropsOverrides?: Partial<ControlledSelectAnchorSelectProps>): Enzyme.ReactWrapper<{}, any> {
    return Enzyme.mount(getSelectRenderProp(wrapper)({
        onHide: () => { },
        ...selectPropsOverrides,
    }));
}
export function renderButton(wrapper: Enzyme.ReactWrapper, buttonPropsOverride?: Partial<ControlledSelectAnchorButtonProps>): Enzyme.ReactWrapper<{}, any> {
    return Enzyme.mount(getButtonRenderProp(wrapper)({
        "aria-expanded": false,
        "aria-haspopup": "menu",
        onClick: () => { },
        ...buttonPropsOverride,
    }));
}
