import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { CheckboxMenuItemPresentation, type CheckboxMenuItemPresentationProps, } from "asana/web/ui/menus/presentation/checkbox_menu_item_presentation";
import { KeyboardShortcutLabel } from "asana/web/ui/shortcuts/keyboard_shortcut_label";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "CheckboxMenuItemPresentation",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    const CheckboxMenuItemWrapper = (props: Omit<React.PropsWithChildren<CheckboxMenuItemPresentationProps>, "services" | "isSelected"> & {
        defaultCheckedState?: boolean;
    }) => {
        const [isSelected] = React.useState(props.defaultCheckedState ?? true);
        return (<CheckboxMenuItemPresentation {...props} services={t.services} isSelected={isSelected}/>);
    };
    example("basic checkbox menu item", () => {
        return <CheckboxMenuItemWrapper>I'm a checkbox item</CheckboxMenuItemWrapper>;
    });
    example("checkbox menu item with customized className", () => {
        return (<CheckboxMenuItemWrapper className="CheckboxMenuItem-theBestClass">
                    I have a cool class
                </CheckboxMenuItemWrapper>);
    });
    example("checkbox menu item with keyboard shortcut", () => {
        return (<CheckboxMenuItemWrapper rightIcon={<KeyboardShortcutLabel hasTabKey shortcutKey="T" services={t.services}/>}>
                    Add tags
                </CheckboxMenuItemWrapper>);
    });
    example("unselected checkbox menu item", () => {
        return (<CheckboxMenuItemWrapper defaultCheckedState={false}>
                    I'm a checkbox item
                </CheckboxMenuItemWrapper>);
    });
    example("disabled checkbox menu item checked", () => {
        return (<CheckboxMenuItemWrapper isDisabled>I'm a checkbox item</CheckboxMenuItemWrapper>);
    });
    example("disabled checkbox menu item unchecked", () => {
        return (<CheckboxMenuItemWrapper isDisabled defaultCheckedState={false}>
                    I'm a checkbox item
                </CheckboxMenuItemWrapper>);
    });
});
