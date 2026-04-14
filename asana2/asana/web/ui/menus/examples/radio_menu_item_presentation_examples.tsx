import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type RadioMenuItemPresentationProps, RadioMenuItemPresentation, } from "asana/web/ui/menus/presentation/radio_menu_item_presentation";
import { KeyboardShortcutLabel } from "asana/web/ui/shortcuts/keyboard_shortcut_label";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "RadioMenuItemPresentation",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    const RadioMenuItemWrapper = (props: Omit<React.PropsWithChildren<RadioMenuItemPresentationProps>, "services" | "isSelected"> & {
        defaultCheckedState?: boolean;
    }) => {
        const [isSelected] = React.useState(props.defaultCheckedState ?? true);
        return (<RadioMenuItemPresentation {...props} services={t.services} isSelected={isSelected}/>);
    };
    example("basic radio menu item", () => {
        return <RadioMenuItemWrapper>I'm a radio item</RadioMenuItemWrapper>;
    });
    example("radio menu item with customized className", () => {
        return (<RadioMenuItemWrapper className="RadioMenuItemPresentation-theBestClass">
                    I have a cool class
                </RadioMenuItemWrapper>);
    });
    example("radio menu item with keyboard shortcut", () => {
        return (<RadioMenuItemWrapper rightIcon={<KeyboardShortcutLabel hasTabKey shortcutKey="T" services={t.services}/>}>
                    Add tags
                </RadioMenuItemWrapper>);
    });
    example("disabled radio menu item", () => {
        return <RadioMenuItemWrapper isDisabled>I'm a radio item</RadioMenuItemWrapper>;
    });
});
