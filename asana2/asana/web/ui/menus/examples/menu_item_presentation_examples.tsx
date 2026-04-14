import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LinkIcon } from "asana/web/ui/icons/link_icon";
import { ProjectAddIcon } from "asana/web/ui/icons/project_add_icon";
import { StarIcon } from "asana/web/ui/icons/star_icon";
import { MenuItemPresentation } from "asana/web/ui/menus/presentation/menu_item_presentation";
import { KeyboardShortcutLabel } from "asana/web/ui/shortcuts/keyboard_shortcut_label";
import { VStack } from "asana/web/ui/stack/v_stack";
import { concatenateIds } from "asana/web/ui/util/ids";
import * as UniqueId from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "MenuItemPresentation",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("basic menu item", () => {
        return (<MenuItemPresentation services={t.services}>I'm a menu item</MenuItemPresentation>);
    });
    example("menu item with customized className", () => {
        return (<MenuItemPresentation className="MenuItemPresentation-theBestClass" services={t.services}>
                    I have a cool class
                </MenuItemPresentation>);
    });
    example("menu item with customized icon", () => {
        return (<VStack gap="spacing-16" align="start" justify="start">
                    <MenuItemPresentation leftIcon={<LinkIcon />} services={t.services}>
                        Add item
                    </MenuItemPresentation>
                    <p>Screen reader announces: "menu item, Add item".</p>
                    <p>
                        Icons rendered purely for decoration should be hidden from screen readers.
                    </p>
                </VStack>);
    });
    example("menu item with aria-describedby", () => {
        return (<VStack gap="spacing-16" align="start" justify="start">
                    <span id="some-menu-header-1234">This is a header</span>
                    <MenuItemPresentation aria-describedby="some-menu-header-1234" services={t.services}>
                        I have an aria-describedby
                    </MenuItemPresentation>
                    <p>
                        Screen reader announces: "menu item, I have an aria-describedby, This is a
                        header".
                    </p>
                </VStack>);
    });
    example("menu item with keyboard shortcut", () => {
        return (<VStack gap="spacing-16" align="start" justify="start">
                    <span id="some-menu-header-1234">This is a header</span>
                    <MenuItemPresentation rightIcon={<KeyboardShortcutLabel hasTabKey shortcutKey="T" services={t.services}/>} aria-describedby="some-menu-header-1234" services={t.services}>
                        Add tags
                    </MenuItemPresentation>
                    <p>
                        Screen reader announces: "menu item, Add tags, Keyboard shortcut: Tab and T,
                        This is a header".
                    </p>
                </VStack>);
    });
    example("menu item with keyboard shortcut and icon without a label", () => {
        return (<VStack gap="spacing-16" align="start" justify="start">
                    <MenuItemPresentation leftIcon={<LinkIcon />} rightIcon={<KeyboardShortcutLabel hasTabKey shortcutKey="T" services={t.services}/>} services={t.services}>
                        Add tags
                    </MenuItemPresentation>
                    <p>
                        Screen reader announces: "menu item, Add tags, Keyboard shortcut: Tab and
                        T".
                    </p>
                </VStack>);
    });
    example("menu item with non-decorative, meaningful icons", () => {
        return (<VStack gap="spacing-16" align="start" justify="start">
                    <MenuItemPresentation leftIcon={<ProjectAddIcon ariaLabel="Project"/>} rightIcon={<StarIcon ariaLabel="Favorited"/>} services={t.services}>
                        Project name
                    </MenuItemPresentation>
                    <p>Screen reader announces: "Project, Project name, Favorited".</p>
                    <p>Icons that convey important information should have an invisible label.</p>
                </VStack>);
    });
    example("menu item with complex contents using aria-labelledby and aria-describedby", () => {
        const projectIcon = UniqueId.useUniqueId();
        const projectName = UniqueId.useUniqueId();
        const favoriteIcon = UniqueId.useUniqueId();
        const description = UniqueId.useUniqueId();
        return (<VStack gap="spacing-16" align="start" justify="start">
                        <MenuItemPresentation aria-labelledby={concatenateIds(projectIcon, projectName, favoriteIcon)} aria-describedby={description} leftIcon={<ProjectAddIcon id={projectIcon} ariaLabel="Project"/>} rightIcon={<StarIcon id={favoriteIcon} ariaLabel="Favorited"/>} description={<span id={description}>7 members</span>} services={t.services}>
                            <span id={projectName}>Project name</span>
                        </MenuItemPresentation>
                        <p>
                            Screen reader announces: "menu item, Project, Project name, Favorited, 7
                            members".
                        </p>
                    </VStack>);
    });
    example("disabled menu item", () => {
        return (<VStack gap="spacing-16" align="start" justify="start">
                    <MenuItemPresentation leftIcon={<LinkIcon />} services={t.services} isDisabled>
                        Add item
                    </MenuItemPresentation>
                    <p>Screen reader announces: "menu item, Add item".</p>
                    <p>
                        Icons rendered purely for decoration should be hidden from screen readers.
                    </p>
                </VStack>);
    });
    example("enabled menu item with icon", () => {
        return (<VStack gap="spacing-16" align="start" justify="start">
                    <MenuItemPresentation leftIcon={<LinkIcon />} services={t.services}>
                        Add item
                    </MenuItemPresentation>
                    <p>Screen reader announces: "menu item, Add item".</p>
                    <p>
                        Icons rendered purely for decoration should be hidden from screen readers.
                    </p>
                </VStack>);
    });
});
