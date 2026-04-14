import { uiServiceSet, type UiServiceSetMock, } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { BoldMiniIcon } from "asana/web/ui/icons/bold_mini_icon";
import { ItalicsMiniIcon } from "asana/web/ui/icons/italics_mini_icon";
import { UnderlineMiniIcon } from "asana/web/ui/icons/underline_mini_icon";
import { ToolbarBase } from "asana/web/ui/toolbar/toolbar_base";
import { ToolbarItemBase } from "asana/web/ui/toolbar/toolbar_item_base";
import { useToolbarState } from "asana/web/ui/toolbar/toolbar_state";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ToolbarBase",
    category: "Sol toolbars",
}, s => s.install(uiServiceSet), t => {
    example("basic toolbar", () => {
        return <BasicExample services={t.services}/>;
    });
    example("toolbar with as=Button", () => {
        return <AsButtonExample services={t.services}/>;
    });
});
type ServicesProp = {
    services: UiServiceSetMock;
};
const BasicExample: React.FC<ServicesProp> = ({ services }) => {
    const state = useToolbarState({ orientation: "horizontal" });
    return (<ToolbarBase state={state}>
            <ToolbarItemBase state={state} services={services}>
                item 1
            </ToolbarItemBase>
            <ToolbarItemBase state={state} services={services}>
                item 2
            </ToolbarItemBase>
            <ToolbarItemBase state={state} services={services}>
                item 3
            </ToolbarItemBase>
            <ToolbarItemBase state={state} services={services}>
                item 4
            </ToolbarItemBase>
        </ToolbarBase>);
};
const AsButtonExample: React.FC<ServicesProp> = ({ services }) => {
    const state = useToolbarState({ orientation: "horizontal" });
    return (<ToolbarBase state={state}>
            <ToolbarItemBase as={SubtleIconButton} state={state} aria-label="Bold text" icon={<BoldMiniIcon />} onClick={() => alert("Bolded")} services={services} size="medium"/>
            <ToolbarItemBase as={SubtleIconButton} state={state} aria-label="Italicize text" icon={<ItalicsMiniIcon />} onClick={() => alert("Italicized")} services={services} size="medium"/>
            <ToolbarItemBase as={SubtleIconButton} state={state} aria-label="Underline text" icon={<UnderlineMiniIcon />} onClick={() => alert("Underlined")} services={services} size="medium"/>
        </ToolbarBase>);
};
