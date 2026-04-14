import { asanaServiceSet } from "asana/web/test_mocks/asana_service_set/asana_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { RadioMenuItem } from "asana/web/ui/menus/menu_item/radio_menu_item";
import { MenuHeader } from "asana/web/ui/menus/util/menu_header";
import { MenuSeparator } from "asana/web/ui/menus/util/menu_separator";
import { PageHeaderMenu } from "asana/web/ui/page_headers/menu/page_header_menu";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { TooltipAnchor } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "PageHeaderMenu",
    category: "Sol page headers",
}, s => s.install(serverAndDatastore).install(asanaServiceSet), t => {
    example("basic PageHeaderMenu", () => {
        const { services } = t;
        return (<PageHeaderMenu services={services}>
                    <MenuItem services={services}>First item</MenuItem>
                    <MenuItem services={services}>Seconditem</MenuItem>
                    <MenuItem services={services}>Third item</MenuItem>
                </PageHeaderMenu>);
    });
    example("PageHeaderMenu with more items", () => {
        const { services } = t;
        type Fruit = "banana" | "lychee" | "watermelon";
        const [chosenfruit, setChosenFruit] = React.useState<Fruit | null>(null);
        const chooseFruit = (fruit: Fruit): void => {
            setChosenFruit(lastFruit => (lastFruit === fruit ? null : fruit));
        };
        return (<PageHeaderMenu services={services}>
                    <MenuItem services={services}>First item</MenuItem>
                    <MenuItem services={services}>Seconditem</MenuItem>
                    <MenuItem services={services}>Third item</MenuItem>
                    <MenuSeparator />
                    <MenuHeader services={services} label="Favorite fruit" id="favorite-fruit"/>
                    <RadioMenuItem isSelected={chosenfruit === "banana"} onItemSelect={() => chooseFruit("banana")} services={services}>
                        Banana
                    </RadioMenuItem>
                    <RadioMenuItem isSelected={chosenfruit === "lychee"} onItemSelect={() => chooseFruit("lychee")} services={services}>
                        Lychee
                    </RadioMenuItem>
                    <RadioMenuItem isSelected={chosenfruit === "watermelon"} onItemSelect={() => chooseFruit("watermelon")} services={services}>
                        Watermelon
                    </RadioMenuItem>
                </PageHeaderMenu>);
    });
    example("PageHeaderMenu with tooltip around anchor button", () => {
        const { services } = t;
        return (<PageHeaderMenu services={services} buttonWrapper={button => (<TooltipAnchor layer={<Tooltip services={services}>Click to open</Tooltip>} services={services}>
                            {button}
                        </TooltipAnchor>)}>
                    <MenuItem services={services}>First item</MenuItem>
                    <MenuItem services={services}>Seconditem</MenuItem>
                    <MenuItem services={services}>Third item</MenuItem>
                </PageHeaderMenu>);
    });
});
