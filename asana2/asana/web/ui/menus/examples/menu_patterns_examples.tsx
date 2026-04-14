import { NavigationLinkMenuItem } from "asana/web/sol/menus/menu_item/navigation_link_menu_item";
import { asanaServiceSet } from "asana/web/test_mocks/asana_service_set/asana_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { BlockingIcon } from "asana/web/ui/icons/blocking_icon";
import { ChevronDownIcon } from "asana/web/ui/icons/chevron_down_icon";
import { ChevronDownMiniIcon } from "asana/web/ui/icons/chevron_down_mini_icon";
import { InfoIcon } from "asana/web/ui/icons/info_icon";
import { LinkIcon } from "asana/web/ui/icons/link_icon";
import { PencilIcon } from "asana/web/ui/icons/pencil_icon";
import { ProjectIcon } from "asana/web/ui/icons/project_icon";
import { TemplateIcon } from "asana/web/ui/icons/template_icon";
import { TrashIcon } from "asana/web/ui/icons/trash_icon";
import { createProjectRouteHelper } from "asana/web/ui/link/testing/links_testing";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { PaginatedMenu } from "asana/web/ui/menus/menu/paginated_menu";
import { PaginatedSubmenu } from "asana/web/ui/menus/menu/paginated_submenu";
import { Submenu } from "asana/web/ui/menus/menu/submenu";
import { CheckboxMenuItem } from "asana/web/ui/menus/menu_item/checkbox_menu_item";
import { DangerMenuItem } from "asana/web/ui/menus/menu_item/danger_menu_item";
import { LinkMenuItem } from "asana/web/ui/menus/menu_item/link_menu_item";
import { MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { PremiumIconMenuItem } from "asana/web/ui/menus/menu_item/premium_icon_menu_item";
import { RadioMenuItem } from "asana/web/ui/menus/menu_item/radio_menu_item";
import { SubmenuItem } from "asana/web/ui/menus/menu_item/submenu_item";
import { MenuAnchor, Align } from "asana/web/ui/menus/util/menu_anchor";
import { MenuHeader } from "asana/web/ui/menus/util/menu_header";
import { MenuSeparator } from "asana/web/ui/menus/util/menu_separator";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { TooltipAnchor, TooltipAnchorSide, } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "MenuPatterns",
    category: "Sol menus",
}, s => s.install(serverAndDatastore).install(asanaServiceSet), t => {
    example("Menu pattern 1", () => {
        const { services } = t;
        return (<VStack gap="spacing-16" align="start">
                    <Paragraph>
                        A menu with a PrimaryButton anchor and MenuHeader. It contains a
                        DangerMenuItem and PremiumIconMenuItem and also demonstrates how to use
                        `preventDefault` to prevent the default behavior of closing the menu on
                        click.
                    </Paragraph>
                    <MenuAnchor renderButton={buttonProps => (<PrimaryButton {...buttonProps} services={services} icon={<ChevronDownIcon />}>
                                Menu Pattern 1
                            </PrimaryButton>)} layerAlign={Align.Start} renderMenu={menuProps => (<Menu onHide={menuProps.onHide} services={services} className="MenuPatternsExamples-menu--withMaxWidth">
                                <MenuHeader id="menuHeaderId" label="Project actions" services={services}/>
                                <MenuItem leftIcon={<PencilIcon />} services={services} parentFileName="menu_pattern_examples.tsx">
                                    Edit project details
                                </MenuItem>
                                <MenuItem leftIcon={<LinkIcon />} rightIcon={<LinkIcon />} services={services} parentFileName="menu_pattern_examples.tsx">
                                    Copy project link and a really long menu item name that will
                                    surely be truncated with an ellipsis
                                </MenuItem>
                                <MenuItem leftIcon={<LinkIcon />} rightIcon={<LinkIcon />} description="There are so many items here" services={services} parentFileName="menu_pattern_examples.tsx">
                                    Copy project link with a description and a really long menu item
                                    name that will surely be truncated with an ellipsis
                                </MenuItem>
                                <MenuItem leftIcon={<LinkIcon />} services={services} parentFileName="menu_pattern_examples.tsx" onItemSelect={e => {
                    e.preventDefault();
                }}>
                                    I don't close the menu
                                </MenuItem>
                                <DangerMenuItem leftIcon={<TrashIcon />} services={services} parentFileName="menu_pattern_examples.tsx">
                                    Delete project
                                </DangerMenuItem>
                                <PremiumIconMenuItem leftIcon={<TemplateIcon />} services={services} parentFileName="menu_pattern_examples.tsx">
                                    Premium thing with a really long name that should get truncated
                                    with ellipsis
                                </PremiumIconMenuItem>
                            </Menu>)} services={services}/>
                </VStack>);
    });
    example("Menu pattern 2", () => {
        const { services } = t;
        return (<VStack gap="spacing-16" align="start">
                    <Paragraph>
                        A PaginatedMenu with a PaginatedSubmenu. It contains a tooltip on one menu
                        item.
                    </Paragraph>
                    <MenuAnchor renderButton={buttonProps => (<SecondaryButton {...buttonProps} services={services} rightIcon={<ChevronDownMiniIcon />}>
                                Menu Pattern 2
                            </SecondaryButton>)} layerAlign={Align.Start} renderMenu={menuProps => (<PaginatedMenu onHide={menuProps.onHide} services={services} isLoading onScrollToBottom={() => { }}>
                                <MenuItem services={services} parentFileName="menu_pattern_examples.tsx">
                                    Regular menu item
                                </MenuItem>
                                <SubmenuItem renderSubmenu={({ onHide, focusParent, ref }) => (<PaginatedSubmenu onHide={onHide} ref={ref} focusParent={focusParent} isLoading onScrollToBottom={() => { }} services={services}>
                                            <MenuHeader id="menuHeaderId" label="Submenu actions" services={services}/>
                                            <MenuItem services={services} parentFileName="menu_pattern_examples.tsx">
                                                First item
                                            </MenuItem>
                                        </PaginatedSubmenu>)} services={services} parentFileName="menu_pattern_examples.tsx">
                                    Submenu item
                                </SubmenuItem>
                                <TooltipAnchor type="label" side={TooltipAnchorSide.Right} layer={<Tooltip services={services}>
                                            I'm a tooltip! But, do your best not to use me on
                                            MenuItems when possible.
                                        </Tooltip>} services={services}>
                                    <MenuItem services={services} parentFileName="menu_pattern_examples.tsx">
                                        Regular menu item with a tooltip
                                    </MenuItem>
                                </TooltipAnchor>
                            </PaginatedMenu>)} services={services}/>
                </VStack>);
    });
    example("Menu pattern 3", () => {
        const { services } = t;
        return (<VStack gap="spacing-16" align="start">
                    <Paragraph>
                        A menu with LinkItems and a submenu of NavigationLinkItems.
                    </Paragraph>
                    <MenuAnchor renderButton={buttonProps => (<SecondaryButton {...buttonProps} services={services} rightIcon={<ChevronDownMiniIcon />}>
                                Menu Pattern 3
                            </SecondaryButton>)} layerAlign={Align.Start} renderMenu={menuProps => (<Menu onHide={menuProps.onHide} services={services}>
                                <LinkMenuItem leftIcon={<InfoIcon />} href="https://www.asana.com/" openInNewWindow services={services} parentFileName="menu_pattern_examples.tsx">
                                    Link menu item 1
                                </LinkMenuItem>
                                <LinkMenuItem leftIcon={<InfoIcon />} href="https://www.asana.com/" openInNewWindow services={services} parentFileName="menu_pattern_examples.tsx">
                                    Link menu item 2
                                </LinkMenuItem>
                                <SubmenuItem renderSubmenu={({ onHide, focusParent, ref }) => (<Submenu ref={ref} onHide={onHide} focusParent={focusParent} services={services}>
                                            <NavigationLinkMenuItem leftIcon={<ProjectIcon />} routeChangeRequest={createProjectRouteHelper} services={services} parentFileName="menu_pattern_examples.tsx">
                                                Navigation link item 1
                                            </NavigationLinkMenuItem>
                                            <NavigationLinkMenuItem leftIcon={<ProjectIcon />} routeChangeRequest={createProjectRouteHelper} services={services} parentFileName="menu_pattern_examples.tsx">
                                                Navigation link item 2
                                            </NavigationLinkMenuItem>
                                            <NavigationLinkMenuItem leftIcon={<ProjectIcon />} routeChangeRequest={createProjectRouteHelper} services={services} parentFileName="menu_pattern_examples.tsx">
                                                Navigation link item 3
                                            </NavigationLinkMenuItem>
                                        </Submenu>)} services={services} parentFileName="menu_pattern_examples.tsx">
                                    Navigation link items
                                </SubmenuItem>
                            </Menu>)} services={services}/>
                </VStack>);
    });
    example("Menu pattern 4", () => {
        const { services } = t;
        const [isSelected, setIsSelected] = React.useState(false);
        return (<VStack gap="spacing-16" align="start">
                    <Paragraph>
                        A menu with a RadioMenuItem and DangerMenuItem. It has a disabled menu item
                        with a description.
                    </Paragraph>
                    <MenuAnchor renderButton={buttonProps => (<SecondaryButton {...buttonProps} services={services} rightIcon={<ChevronDownMiniIcon />}>
                                Menu Pattern 4
                            </SecondaryButton>)} layerAlign={Align.Start} renderMenu={menuProps => (<Menu onHide={menuProps.onHide} services={services}>
                                <RadioMenuItem services={services} isSelected={isSelected} onItemSelect={() => setIsSelected(prevIsSelected => !prevIsSelected)} parentFileName="menu_pattern_examples.tsx">
                                    Radio menu item 1
                                </RadioMenuItem>
                                <MenuItem leftIcon={<BlockingIcon />} description="Reason why menu item is disabled." isDisabled services={services} parentFileName="menu_pattern_examples.tsx">
                                    Menu item
                                </MenuItem>
                                <MenuSeparator />
                                <DangerMenuItem leftIcon={<TrashIcon />} services={services} parentFileName="menu_pattern_examples.tsx">
                                    Delete project
                                </DangerMenuItem>
                            </Menu>)} services={services}/>
                </VStack>);
    });
    example("Menu pattern 5", () => {
        const { services } = t;
        const [isSelected1, setIsSelected1] = React.useState(false);
        const [isSelected2, setIsSelected2] = React.useState(false);
        return (<VStack gap="spacing-16" align="start">
                    <Paragraph>
                        A menu with CheckboxMenuItems and a PremiumIconMenuItem. It has a disabled
                        MenuItem, as well as a MenuSeparator.
                    </Paragraph>
                    <MenuAnchor renderButton={buttonProps => (<SecondaryButton {...buttonProps} services={services} rightIcon={<ChevronDownMiniIcon />}>
                                Menu Pattern 5
                            </SecondaryButton>)} layerAlign={Align.Start} renderMenu={menuProps => (<Menu onHide={menuProps.onHide} services={services}>
                                <CheckboxMenuItem services={services} isSelected={isSelected1} onItemSelect={() => setIsSelected1(prevIsSelected => !prevIsSelected)} parentFileName="menu_pattern_examples.tsx">
                                    Checkbox menu item 1
                                </CheckboxMenuItem>
                                <CheckboxMenuItem services={services} isSelected={isSelected2} onItemSelect={() => setIsSelected2(prevIsSelected => !prevIsSelected)} parentFileName="menu_pattern_examples.tsx">
                                    Checkbox menu item 2
                                </CheckboxMenuItem>
                                <TooltipAnchor type="label" side={TooltipAnchorSide.Right} layer={<Tooltip services={services}>
                                            You can add a tooltip to a disabled menu item, however
                                            it's better to use the discription to provide this
                                            context if possible
                                        </Tooltip>} services={services}>
                                    <MenuItem leftIcon={<BlockingIcon />} isDisabled services={services} parentFileName="menu_pattern_examples.tsx">
                                        Disabled menu item
                                    </MenuItem>
                                </TooltipAnchor>
                                <MenuSeparator />
                                <PremiumIconMenuItem leftIcon={<TemplateIcon />} services={services} parentFileName="menu_pattern_examples.tsx">
                                    Premium icon menu item
                                </PremiumIconMenuItem>
                            </Menu>)} services={services}/>
                </VStack>);
    });
});
