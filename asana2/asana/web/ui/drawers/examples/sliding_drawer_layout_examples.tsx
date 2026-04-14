import { lunaWebAppServiceSet } from "asana/web/test_mocks/luna_web_app_service_set/luna_web_app_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { DrawerPanelInlinePresentation } from "asana/web/ui/drawers/presentation/drawer_panel_inline_presentation";
import { DrawerPanelOverlayPresentation } from "asana/web/ui/drawers/presentation/drawer_panel_overlay_presentation";
import { SlidingDrawerLayout, type SlidingDrawerLayoutProps, } from "asana/web/ui/drawers/presentation/sliding_drawer_layout";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Heading } from "asana/web/ui/typography/heading";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "SlidingDrawerLayout",
    category: "Sol drawers",
}, s => s.install(serverAndDatastore).install(lunaWebAppServiceSet), t => {
    example("Overlay (no push)", () => {
        return (<Example shouldPushContent={false} drawer={<DrawerPanelOverlayPresentation width="sizing-480">
                            {drawerContent("This drawer overlays the page.")}
                        </DrawerPanelOverlayPresentation>}>
                    Toggle the drawer to see it overlay the main content of the page
                </Example>);
    });
    example("Push content", () => {
        return (<Example shouldPushContent drawerWidthPercent={50} drawerWidthMaxPx={700} drawer={<DrawerPanelInlinePresentation>
                            {drawerContent("This drawer pushes the content.")}
                        </DrawerPanelInlinePresentation>}>
                    Toggle the drawer to see it push the main content of the page
                </Example>);
    });
    type ExampleProps = {
        drawer: React.ReactElement;
        children: React.ReactNode;
    } & Partial<SlidingDrawerLayoutProps>;
    const Example: React.FC<ExampleProps> = ({ drawer, children, ...props }) => {
        const [isOpen, setIsOpen] = React.useState(false);
        return (<VStack gap="spacing-12" align="stretch" className="SlidingDrawerLayoutExamples">
                    <SlidingDrawerLayout services={t.services} isDrawerOpen={isOpen} {...props} renderMain={() => (<div className="SlidingDrawerLayoutExamples-mainContent">
                                <Paragraph>{children}</Paragraph>
                            </div>)} renderDrawer={() => drawer}/>
                    <SecondaryButton services={t.services} onClick={() => setIsOpen((open: boolean) => !open)}>
                        Toggle drawer
                    </SecondaryButton>
                </VStack>);
    };
    const drawerContent = (text: string): React.ReactElement => (<div className="SlidingDrawerLayoutExamples-drawerContent">
                <Heading level="h3">Drawer panel</Heading>
                <Paragraph>{text}</Paragraph>
            </div>);
});
