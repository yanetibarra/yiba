import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LabelPresentation } from "asana/web/ui/forms/label/label_presentation";
import { BuildingIcon } from "asana/web/ui/icons/building_icon";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { RadioMenuItem } from "asana/web/ui/menus/menu_item/radio_menu_item";
import { MenuHeaderStructure } from "asana/web/ui/menus/presentation/menu_header_structure";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "MenuHeaderStructure",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("standard content", () => {
        return (<MenuHeaderStructure>
                    <LabelPresentation as="span" overflow="truncate">
                        Menu header
                    </LabelPresentation>
                </MenuHeaderStructure>);
    });
    example("with left icon", () => {
        return (<MenuHeaderStructure>
                    <BuildingIcon />
                    <LabelPresentation as="span" overflow="truncate">
                        Menu header with icon
                    </LabelPresentation>
                </MenuHeaderStructure>);
    });
    example("building a menu with custom header content", () => {
        interface MyCustomMenuHeaderProps {
            id: string;
            title: string;
            icon: React.ReactNode;
        }
        const MyCustomMenuHeader: React.FC<MyCustomMenuHeaderProps> = ({ id, title, icon }) => {
            return (<MenuHeaderStructure id={id}>
                        {icon}
                        <LabelPresentation as="span" overflow="truncate">
                            {title}
                        </LabelPresentation>
                    </MenuHeaderStructure>);
        };
        const headerId = React.useId();
        return (<Menu services={t.services} onHide={() => { }}>
                    
                    <MyCustomMenuHeader id={headerId} title="Menu header with icon" icon={<BuildingIcon />}/>
                    
                    <RadioMenuItem aria-describedby={headerId} services={t.services} isSelected onItemSelect={() => { }}>
                        Item 1
                    </RadioMenuItem>
                    <RadioMenuItem aria-describedby={headerId} services={t.services} isSelected={false} onItemSelect={() => { }}>
                        Item 2
                    </RadioMenuItem>
                    <RadioMenuItem aria-describedby={headerId} services={t.services} isSelected={false} onItemSelect={() => { }}>
                        Item 3
                    </RadioMenuItem>
                </Menu>);
    });
});
