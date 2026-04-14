import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type DeprecatedSecondarySplitDropdownMenuButtonSize, DeprecatedSecondarySplitDropdownMenuButton, } from "asana/web/ui/buttons/deprecated/deprecated_secondary_split_dropdown_menu_button";
import { DeprecatedMenuItem } from "asana/web/ui/dropdown/deprecated/menu/items/deprecated_menu_item";
import { RocketIcon } from "asana/web/ui/icons/rocket_icon";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DeprecatedSecondarySplitDropdownMenuButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    const sizes: DeprecatedSecondarySplitDropdownMenuButtonSize[] = ["medium", "large"];
    sizes.forEach(size => {
        example(`${size}, with a label`, () => {
            return (<DeprecatedSecondarySplitDropdownMenuButton dropdownButtonAriaLabel="More options" menuItems={[
                    <DeprecatedMenuItem key="1" label="One" services={t.services}/>,
                    <DeprecatedMenuItem key="2" label="Two" services={t.services}/>,
                    <DeprecatedMenuItem key="3" label="Three" services={t.services}/>,
                ]} size={size} services={t.services}>
                        Button
                    </DeprecatedSecondarySplitDropdownMenuButton>);
        });
        example(`${size}, disabled, with a label`, () => {
            return (<DeprecatedSecondarySplitDropdownMenuButton isDisabled dropdownButtonAriaLabel="More options" menuItems={[
                    <DeprecatedMenuItem key="1" label="One" services={t.services}/>,
                    <DeprecatedMenuItem key="2" label="Two" services={t.services}/>,
                    <DeprecatedMenuItem key="3" label="Three" services={t.services}/>,
                ]} size={size} services={t.services}>
                        Button
                    </DeprecatedSecondarySplitDropdownMenuButton>);
        });
        example(`${size}, with an icon`, () => {
            return (<DeprecatedSecondarySplitDropdownMenuButton icon={<RocketIcon />} dropdownButtonAriaLabel="More options" menuItems={[
                    <DeprecatedMenuItem key="1" label="One" services={t.services}/>,
                    <DeprecatedMenuItem key="2" label="Two" services={t.services}/>,
                    <DeprecatedMenuItem key="3" label="Three" services={t.services}/>,
                ]} size={size} services={t.services}>
                        Button
                    </DeprecatedSecondarySplitDropdownMenuButton>);
        });
        example(`${size}, disabled, with an icon`, () => {
            return (<DeprecatedSecondarySplitDropdownMenuButton icon={<RocketIcon />} isDisabled dropdownButtonAriaLabel="More options" menuItems={[
                    <DeprecatedMenuItem key="1" label="One" services={t.services}/>,
                    <DeprecatedMenuItem key="2" label="Two" services={t.services}/>,
                    <DeprecatedMenuItem key="3" label="Three" services={t.services}/>,
                ]} size={size} services={t.services}>
                        Button
                    </DeprecatedSecondarySplitDropdownMenuButton>);
        });
    });
});
