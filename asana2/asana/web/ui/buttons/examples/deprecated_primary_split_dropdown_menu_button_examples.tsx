import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type DeprecatedPrimarySplitDropdownMenuButtonSize, DeprecatedPrimarySplitDropdownMenuButton, } from "asana/web/ui/buttons/deprecated/deprecated_primary_split_dropdown_menu_button";
import { DeprecatedMenuItem } from "asana/web/ui/dropdown/deprecated/menu/items/deprecated_menu_item";
import { RocketIcon } from "asana/web/ui/icons/rocket_icon";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DeprecatedPrimarySplitDropdownMenuButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    const sizes: DeprecatedPrimarySplitDropdownMenuButtonSize[] = ["medium", "large"];
    sizes.forEach(size => {
        example(`${size}, with a label`, () => {
            return (<DeprecatedPrimarySplitDropdownMenuButton dropdownButtonAriaLabel="More options" menuItems={[
                    <DeprecatedMenuItem key="1" label="One" services={t.services}/>,
                    <DeprecatedMenuItem key="2" label="Two" services={t.services}/>,
                    <DeprecatedMenuItem key="3" label="Three" services={t.services}/>,
                ]} size={size} services={t.services}>
                        Button
                    </DeprecatedPrimarySplitDropdownMenuButton>);
        });
        example(`${size}, disabled, with a label`, () => {
            return (<DeprecatedPrimarySplitDropdownMenuButton dropdownButtonAriaLabel="More options" menuItems={[
                    <DeprecatedMenuItem key="1" label="One" services={t.services}/>,
                    <DeprecatedMenuItem key="2" label="Two" services={t.services}/>,
                    <DeprecatedMenuItem key="3" label="Three" services={t.services}/>,
                ]} size={size} isDisabled services={t.services}>
                        Button
                    </DeprecatedPrimarySplitDropdownMenuButton>);
        });
        example(`${size}, with an icon`, () => {
            return (<DeprecatedPrimarySplitDropdownMenuButton icon={<RocketIcon />} dropdownButtonAriaLabel="More options" menuItems={[
                    <DeprecatedMenuItem key="1" label="One" services={t.services}/>,
                    <DeprecatedMenuItem key="2" label="Two" services={t.services}/>,
                    <DeprecatedMenuItem key="3" label="Three" services={t.services}/>,
                ]} size={size} services={t.services}>
                        Button
                    </DeprecatedPrimarySplitDropdownMenuButton>);
        });
        example(`${size}, disabled, with an icon`, () => {
            return (<DeprecatedPrimarySplitDropdownMenuButton icon={<RocketIcon />} isDisabled dropdownButtonAriaLabel="More options" menuItems={[
                    <DeprecatedMenuItem key="1" label="One" services={t.services}/>,
                    <DeprecatedMenuItem key="2" label="Two" services={t.services}/>,
                    <DeprecatedMenuItem key="3" label="Three" services={t.services}/>,
                ]} size={size} services={t.services}>
                        Button
                    </DeprecatedPrimarySplitDropdownMenuButton>);
        });
    });
});
