import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { ChevronDownIcon } from "asana/web/ui/icons/chevron_down_icon";
import { ChevronDownMiniIcon } from "asana/web/ui/icons/chevron_down_mini_icon";
import { PencilIcon } from "asana/web/ui/icons/pencil_icon";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { MenuAnchor, Align } from "asana/web/ui/menus/util/menu_anchor";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "MenuAnchor",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("anchoring a Menu to a SecondaryButton with start align", () => {
        const { services } = t;
        return (<MenuAnchor renderButton={buttonProps => (<SecondaryButton {...buttonProps} services={services} rightIcon={<ChevronDownMiniIcon />}>
                            More actions
                        </SecondaryButton>)} layerAlign={Align.Start} renderMenu={menuProps => (<Menu onHide={menuProps.onHide} services={services}>
                            <MenuItem onItemSelect={() => { }} leftIcon={<PencilIcon />} services={services} parentFileName="menu_anchor_examples.tsx">
                                Edit project details
                            </MenuItem>
                        </Menu>)} services={services}/>);
    });
    example("anchoring a Menu to a PrimaryButton with end align", () => {
        const { services } = t;
        return (<MenuAnchor renderButton={buttonProps => (<PrimaryButton {...buttonProps} services={services} icon={<ChevronDownIcon />}>
                            Menu
                        </PrimaryButton>)} layerAlign={Align.End} renderMenu={menuProps => (<Menu onHide={menuProps.onHide} services={services}>
                            <MenuItem leftIcon={<PencilIcon />} services={services} parentFileName="menu_anchor_examples.tsx">
                                Edit project details
                            </MenuItem>
                        </Menu>)} services={services}/>);
    });
    example("anchoring a Menu with stretch align", () => {
        const { services } = t;
        return (<MenuAnchor renderButton={buttonProps => (<SecondaryButton {...buttonProps} services={services} rightIcon={<ChevronDownMiniIcon />}>
                            I have a menu that matches my width!
                        </SecondaryButton>)} layerAlign={Align.Stretch} renderMenu={menuProps => (<Menu onHide={menuProps.onHide} services={services}>
                            <MenuItem onItemSelect={() => { }} leftIcon={<PencilIcon />} services={services} parentFileName="menu_anchor_examples.tsx">
                                Edit project details
                            </MenuItem>
                        </Menu>)} services={services}/>);
    });
});
