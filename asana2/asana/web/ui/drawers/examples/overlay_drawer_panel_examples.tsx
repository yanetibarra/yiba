import { lunaWebAppServiceSet } from "asana/web/test_mocks/luna_web_app_service_set/luna_web_app_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { DrawerContent } from "asana/web/ui/drawers/drawer_content";
import { DrawerHeader } from "asana/web/ui/drawers/drawer_header";
import { OverlayDrawerPanel } from "asana/web/ui/drawers/overlay_drawer_panel";
import { DrawerUiContext, useDrawerUiState, } from "asana/web/ui/drawers/presentation/drawer_ui_context";
import { useDrawerState } from "asana/web/ui/drawers/state/drawer_state";
import { DrawerStateContext } from "asana/web/ui/drawers/state/drawer_state_context";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
const shortText = "This is short content.";
const longText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. ".repeat(80);
examplesSuite({
    name: "OverlayDrawerPanel",
    category: "Sol drawers",
}, s => s.install(serverAndDatastore).install(lunaWebAppServiceSet), t => {
    const PanelExample: React.FC<{
        content: string;
    }> = ({ content }) => {
        const drawerState = useDrawerState({
            services: t.services,
            isOpen: true,
            applicationSurfaceIds: null,
        });
        const uiContext = useDrawerUiState();
        return (<div style={{ height: 300 }}>
                    <DrawerStateContext.Provider value={drawerState}>
                        <DrawerUiContext.Provider value={uiContext}>
                            <OverlayDrawerPanel width="sizing-480" services={t.services}>
                                <DrawerHeader title="Overlay" services={t.services}/>
                                <DrawerContent services={t.services}>
                                    <Paragraph>{content}</Paragraph>
                                </DrawerContent>
                            </OverlayDrawerPanel>
                        </DrawerUiContext.Provider>
                    </DrawerStateContext.Provider>
                </div>);
    };
    example("short content (no scroll)", () => <PanelExample content={shortText}/>);
    example("long content (scroll)", () => <PanelExample content={longText}/>);
});
