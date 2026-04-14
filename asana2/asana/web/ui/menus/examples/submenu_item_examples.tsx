import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { StarIcon } from "asana/web/ui/icons/star_icon";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { Submenu } from "asana/web/ui/menus/menu/submenu";
import { MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { SubmenuItem } from "asana/web/ui/menus/menu_item/submenu_item";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "SubmenuItem",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("submenu item", () => {
        const { services } = t;
        return (<Menu onHide={() => { }} focusOnMount={false} services={services}>
                    <SubmenuItem renderSubmenu={nestedSubmenuProps => (<Submenu ref={nestedSubmenuProps.ref} onHide={nestedSubmenuProps.onHide} focusParent={nestedSubmenuProps.focusParent} services={services}>
                                <MenuItem onItemSelect={() => { }} services={services} parentFileName="submenu_item_examples.tsx">
                                    Banana
                                </MenuItem>
                                <MenuItem onItemSelect={() => { }} services={services} parentFileName="submenu_item_examples.tsx">
                                    Peach
                                </MenuItem>
                            </Submenu>)} services={services} parentFileName="submenu_item_examples.tsx">
                        Fruit
                    </SubmenuItem>
                </Menu>);
    });
    example("submenu item with leftIcon", () => {
        const { services } = t;
        return (<Menu onHide={() => { }} focusOnMount={false} services={services}>
                    <SubmenuItem leftIcon={<StarIcon />} renderSubmenu={nestedSubmenuProps => (<Submenu ref={nestedSubmenuProps.ref} onHide={nestedSubmenuProps.onHide} focusParent={nestedSubmenuProps.focusParent} services={services}>
                                <MenuItem onItemSelect={() => { }} services={services} parentFileName="submenu_item_examples.tsx">
                                    Banana
                                </MenuItem>
                                <MenuItem onItemSelect={() => { }} services={services} parentFileName="submenu_item_examples.tsx">
                                    Peach
                                </MenuItem>
                            </Submenu>)} services={services} parentFileName="submenu_item_examples.tsx">
                        Fruit
                    </SubmenuItem>
                </Menu>);
    });
    example("submenu item with description", () => {
        const { services } = t;
        return (<Menu onHide={() => { }} focusOnMount={false} services={services}>
                    <SubmenuItem description="Some delicious options" renderSubmenu={nestedSubmenuProps => (<Submenu ref={nestedSubmenuProps.ref} onHide={nestedSubmenuProps.onHide} focusParent={nestedSubmenuProps.focusParent} services={services}>
                                <MenuItem onItemSelect={() => { }} services={services} parentFileName="submenu_item_examples.tsx">
                                    Banana
                                </MenuItem>
                                <MenuItem onItemSelect={() => { }} services={services} parentFileName="submenu_item_examples.tsx">
                                    Peach
                                </MenuItem>
                            </Submenu>)} services={services} parentFileName="submenu_item_examples.tsx">
                        Fruit
                    </SubmenuItem>
                </Menu>);
    });
    example("submenu item with items displayed on the left", () => {
        const { services } = t;
        return (<Menu onHide={() => { }} focusOnMount={false} services={services}>
                    <SubmenuItem layerSide="left" renderSubmenu={nestedSubmenuProps => (<Submenu ref={nestedSubmenuProps.ref} onHide={nestedSubmenuProps.onHide} focusParent={nestedSubmenuProps.focusParent} services={services}>
                                <MenuItem onItemSelect={() => { }} services={services} parentFileName="submenu_item_examples.tsx">
                                    Banana
                                </MenuItem>
                                <MenuItem onItemSelect={() => { }} services={services} parentFileName="submenu_item_examples.tsx">
                                    Peach
                                </MenuItem>
                            </Submenu>)} services={services} parentFileName="submenu_item_examples.tsx">
                        Fruit
                    </SubmenuItem>
                </Menu>);
    });
});
