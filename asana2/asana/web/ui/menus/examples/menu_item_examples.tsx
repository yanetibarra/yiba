import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LinkIcon } from "asana/web/ui/icons/link_icon";
import { ProjectAddIcon } from "asana/web/ui/icons/project_add_icon";
import { StarIcon } from "asana/web/ui/icons/star_icon";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { KeyboardShortcutLabel } from "asana/web/ui/shortcuts/keyboard_shortcut_label";
import { VStack } from "asana/web/ui/stack/v_stack";
import { concatenateIds } from "asana/web/ui/util/ids";
import * as UniqueId from "asana/web/ui/util/unique_id";
import { beforeEach, example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "MenuItem",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("basic menu item", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <MenuItem services={services} parentFileName="menu_item_examples.tsx">
                        I'm a menu item
                    </MenuItem>
                </Menu>);
    });
    example("menu item with customized className", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <MenuItem className="MenuItem-theBestClass" services={services} parentFileName="menu_item_examples.tsx">
                        I have a cool class
                    </MenuItem>
                </Menu>);
    });
    example("menu item with a left icon", () => {
        const { services } = t;
        return (<VStack gap="spacing-16" align="start" justify="start">
                    <Menu services={services} onHide={() => { }} focusOnMount={false}>
                        <MenuItem leftIcon={<LinkIcon />} services={services} parentFileName="menu_item_examples.tsx">
                            Add item
                        </MenuItem>
                    </Menu>
                    <p>Screen reader announces: "menu item, Add item".</p>
                    <p>
                        Icons rendered purely for decoration should be hidden from screen readers.
                    </p>
                </VStack>);
    });
    example("menu item with description", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <MenuItem description="You'll want to look inside" services={services} parentFileName="menu_item_examples.tsx">
                        Cool project
                    </MenuItem>
                </Menu>);
    });
    example("menu item with aria-describedby", () => {
        const { services } = t;
        return (<VStack gap="spacing-16" align="start" justify="start">
                    <span id="some-menu-header-1234">This is a header</span>
                    <Menu services={services} onHide={() => { }} focusOnMount={false}>
                        <MenuItem aria-describedby="some-menu-header-1234" services={services} parentFileName="menu_item_examples.tsx">
                            I have an aria-describedby
                        </MenuItem>
                    </Menu>
                    <p>
                        Screen reader announces: "menu item, I have an aria-describedby, This is a
                        header".
                    </p>
                </VStack>);
    });
    example("menu item with keyboard shortcut in rightIcon slot", () => {
        const { services } = t;
        return (<VStack gap="spacing-16" align="start" justify="start">
                    <span id="some-menu-header-1234">This is a header</span>
                    <Menu services={services} onHide={() => { }} focusOnMount={false}>
                        <MenuItem rightIcon={<KeyboardShortcutLabel hasTabKey shortcutKey="T" services={services}/>} aria-describedby="some-menu-header-1234" services={services} parentFileName="menu_item_examples.tsx">
                            Add tags
                        </MenuItem>
                    </Menu>
                    <p>
                        Screen reader announces: "menu item, Add tags, Keyboard shortcut: Tab and T,
                        This is a header".
                    </p>
                </VStack>);
    });
    example("disabled menu item", () => {
        const { services } = t;
        return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                    <MenuItem description="You'll want to look inside" leftIcon={<ProjectAddIcon />} isDisabled services={services} parentFileName="menu_item_examples.tsx">
                        Cool project
                    </MenuItem>
                </Menu>);
    });
    example("menu item with keyboard shortcut and icon without a label", () => {
        const { services } = t;
        return (<VStack gap="spacing-16" align="start" justify="start">
                    <Menu services={services} onHide={() => { }} focusOnMount={false}>
                        <MenuItem leftIcon={<LinkIcon />} rightIcon={<KeyboardShortcutLabel hasTabKey shortcutKey="T" services={services}/>} services={services} parentFileName="menu_item_examples.tsx">
                            Add tags
                        </MenuItem>
                    </Menu>
                    <p>
                        Screen reader announces: "menu item, Add tags, Keyboard shortcut: Tab and
                        T".
                    </p>
                </VStack>);
    });
    example("menu item with non-decorative, meaningful icons", () => {
        const { services } = t;
        return (<VStack gap="spacing-16" align="start" justify="start">
                    <Menu services={services} onHide={() => { }} focusOnMount={false}>
                        <MenuItem onItemSelect={Functions.noop} leftIcon={<ProjectAddIcon ariaLabel="Project"/>} rightIcon={<StarIcon ariaLabel="Favorited"/>} services={services} parentFileName="menu_item_examples.tsx">
                            Project name
                        </MenuItem>
                    </Menu>
                    <p>Screen reader announces: "Project, Project name, Favorited".</p>
                    <p>Icons that convey important information should have an invisible label.</p>
                </VStack>);
    });
    example("menu item with icons and description using aria-labelledby and aria-describedby", () => {
        const { services } = t;
        const projectIcon = UniqueId.useUniqueId();
        const projectName = UniqueId.useUniqueId();
        const favoriteIcon = UniqueId.useUniqueId();
        const description = UniqueId.useUniqueId();
        return (<VStack gap="spacing-16" align="start" justify="start">
                        <Menu services={services} onHide={() => { }} focusOnMount={false}>
                            <MenuItem aria-labelledby={concatenateIds(projectIcon, projectName, favoriteIcon)} aria-describedby={description} leftIcon={<ProjectAddIcon id={projectIcon} ariaLabel="Project"/>} rightIcon={<StarIcon id={favoriteIcon} ariaLabel="Favorited"/>} description={<span id={description}>7 members</span>} onItemSelect={Functions.noop} services={services} parentFileName="menu_item_examples.tsx">
                                <span id={projectName}>Project name</span>
                            </MenuItem>
                        </Menu>
                        <p>
                            Screen reader announces: "menu item, Project, Project name, Favorited, 7
                            members".
                        </p>
                    </VStack>);
    });
    suite("with dsys_menu_select_item_theme_consistency experiment enabled (remove backwards compatibility icon positioning adjustment)", () => {
        beforeEach(() => {
            t.services.experiments.mockExperimentalFeatureEnabled("dsys_menu_select_item_theme_consistency");
        });
        example("[theme consistency] basic menu item", () => {
            const { services } = t;
            return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                            <MenuItem services={services} parentFileName="menu_item_examples.tsx">
                                I'm a menu item
                            </MenuItem>
                        </Menu>);
        });
        example("[theme consistency] menu item with customized className", () => {
            const { services } = t;
            return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                            <MenuItem className="MenuItem-theBestClass" services={services} parentFileName="menu_item_examples.tsx">
                                I have a cool class
                            </MenuItem>
                        </Menu>);
        });
        example("[theme consistency] menu item with a left icon", () => {
            const { services } = t;
            return (<VStack gap="spacing-16" align="start" justify="start">
                            <Menu services={services} onHide={() => { }} focusOnMount={false}>
                                <MenuItem leftIcon={<LinkIcon />} services={services} parentFileName="menu_item_examples.tsx">
                                    Add item
                                </MenuItem>
                            </Menu>
                            <p>Screen reader announces: "menu item, Add item".</p>
                            <p>
                                Icons rendered purely for decoration should be hidden from screen
                                readers.
                            </p>
                        </VStack>);
        });
        example("[theme consistency] menu item with description", () => {
            const { services } = t;
            return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                            <MenuItem description="You'll want to look inside" services={services} parentFileName="menu_item_examples.tsx">
                                Cool project
                            </MenuItem>
                        </Menu>);
        });
        example("[theme consistency] menu item with aria-describedby", () => {
            const { services } = t;
            return (<VStack gap="spacing-16" align="start" justify="start">
                            <span id="some-menu-header-1234">This is a header</span>
                            <Menu services={services} onHide={() => { }} focusOnMount={false}>
                                <MenuItem aria-describedby="some-menu-header-1234" services={services} parentFileName="menu_item_examples.tsx">
                                    I have an aria-describedby
                                </MenuItem>
                            </Menu>
                            <p>
                                Screen reader announces: "menu item, I have an aria-describedby,
                                This is a header".
                            </p>
                        </VStack>);
        });
        example("[theme consistency] menu item with keyboard shortcut in rightIcon slot", () => {
            const { services } = t;
            return (<VStack gap="spacing-16" align="start" justify="start">
                                <span id="some-menu-header-1234">This is a header</span>
                                <Menu services={services} onHide={() => { }} focusOnMount={false}>
                                    <MenuItem rightIcon={<KeyboardShortcutLabel hasTabKey shortcutKey="T" services={services}/>} aria-describedby="some-menu-header-1234" services={services} parentFileName="menu_item_examples.tsx">
                                        Add tags
                                    </MenuItem>
                                </Menu>
                                <p>
                                    Screen reader announces: "menu item, Add tags, Keyboard
                                    shortcut: Tab and T, This is a header".
                                </p>
                            </VStack>);
        });
        example("[theme consistency] disabled menu item", () => {
            const { services } = t;
            return (<Menu services={services} onHide={() => { }} focusOnMount={false}>
                            <MenuItem description="You'll want to look inside" leftIcon={<ProjectAddIcon />} isDisabled services={services} parentFileName="menu_item_examples.tsx">
                                Cool project
                            </MenuItem>
                        </Menu>);
        });
        example("[theme consistency] menu item with keyboard shortcut and icon without a label", () => {
            const { services } = t;
            return (<VStack gap="spacing-16" align="start" justify="start">
                                <Menu services={services} onHide={() => { }} focusOnMount={false}>
                                    <MenuItem leftIcon={<LinkIcon />} rightIcon={<KeyboardShortcutLabel hasTabKey shortcutKey="T" services={services}/>} services={services} parentFileName="menu_item_examples.tsx">
                                        Add tags
                                    </MenuItem>
                                </Menu>
                                <p>
                                    Screen reader announces: "menu item, Add tags, Keyboard
                                    shortcut: Tab and T".
                                </p>
                            </VStack>);
        });
        example("[theme consistency] menu item with non-decorative, meaningful icons", () => {
            const { services } = t;
            return (<VStack gap="spacing-16" align="start" justify="start">
                                <Menu services={services} onHide={() => { }} focusOnMount={false}>
                                    <MenuItem onItemSelect={Functions.noop} leftIcon={<ProjectAddIcon ariaLabel="Project"/>} rightIcon={<StarIcon ariaLabel="Favorited"/>} services={services} parentFileName="menu_item_examples.tsx">
                                        Project name
                                    </MenuItem>
                                </Menu>
                                <p>Screen reader announces: "Project, Project name, Favorited".</p>
                                <p>
                                    Icons that convey important information should have an invisible
                                    label.
                                </p>
                            </VStack>);
        });
        example("[theme consistency] menu item with icons and description using aria-labelledby and aria-describedby", () => {
            const { services } = t;
            const projectIcon = UniqueId.useUniqueId();
            const projectName = UniqueId.useUniqueId();
            const favoriteIcon = UniqueId.useUniqueId();
            const description = UniqueId.useUniqueId();
            return (<VStack gap="spacing-16" align="start" justify="start">
                                <Menu services={services} onHide={() => { }} focusOnMount={false}>
                                    <MenuItem aria-labelledby={concatenateIds(projectIcon, projectName, favoriteIcon)} aria-describedby={description} leftIcon={<ProjectAddIcon id={projectIcon} ariaLabel="Project"/>} rightIcon={<StarIcon id={favoriteIcon} ariaLabel="Favorited"/>} description={<span id={description}>7 members</span>} onItemSelect={Functions.noop} services={services} parentFileName="menu_item_examples.tsx">
                                        <span id={projectName}>Project name</span>
                                    </MenuItem>
                                </Menu>
                                <p>
                                    Screen reader announces: "menu item, Project, Project name,
                                    Favorited, 7 members".
                                </p>
                            </VStack>);
        });
    });
});
