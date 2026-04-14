import { type SelectAnchorButtonProps, type SelectAnchorSelectProps, SelectAnchor, } from "asana/web/ui/forms/selects/util/select_anchor";
import * as Enzyme from "enzyme";
export function getSelectRenderProp(wrapper: Enzyme.ReactWrapper): (selectProps: SelectAnchorSelectProps) => React.ReactElement<{}> {
    return wrapper.find(SelectAnchor).props().renderSelect;
}
export function getButtonRenderProp(wrapper: Enzyme.ReactWrapper): (buttonProps: SelectAnchorButtonProps) => React.ReactElement<{}> {
    return wrapper.find(SelectAnchor).props().renderButton;
}
export function renderSelect(wrapper: Enzyme.ReactWrapper, selectPropsOverrides?: Partial<SelectAnchorSelectProps>): Enzyme.ReactWrapper<{}, any> {
    return Enzyme.mount(getSelectRenderProp(wrapper)({
        onHide: () => { },
        ...selectPropsOverrides,
    }));
}
export function renderButton(wrapper: Enzyme.ReactWrapper, buttonPropsOverride?: Partial<SelectAnchorButtonProps>): Enzyme.ReactWrapper<{}, any> {
    return Enzyme.mount(getButtonRenderProp(wrapper)({
        "aria-expanded": false,
        "aria-haspopup": "menu",
        onClick: () => { },
        ...buttonPropsOverride,
    }));
}
