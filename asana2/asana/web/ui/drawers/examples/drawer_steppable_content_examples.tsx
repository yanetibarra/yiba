import { DrawerStepsProvider } from "asana/web/sol/drawers/drawer_steps_provider";
import { lunaWebAppServiceSet } from "asana/web/test_mocks/luna_web_app_service_set/luna_web_app_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { DrawerSteppableContent } from "asana/web/ui/drawers/drawer_steppable_content";
import { SteppableComponentStepControl } from "asana/web/ui/drawers/examples/internal/steppable_drawer_step_controls";
import { useDrawerState } from "asana/web/ui/drawers/state/drawer_state";
import { DrawerStateContext } from "asana/web/ui/drawers/state/drawer_state_context";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "DrawerSteppableContent",
    category: "Sol drawers",
}, s => s.install(serverAndDatastore).install(lunaWebAppServiceSet), t => {
    example("two steps", () => {
        const Example: React.FC = () => {
            const drawerState = useDrawerState({
                services: t.services,
                isOpen: true,
                applicationSurfaceIds: null,
            });
            const backMap = React.useMemo(() => ({
                root: null,
                details: "root",
            }), []);
            const steps = React.useMemo(() => ({
                root: () => <Paragraph>This is the root content.</Paragraph>,
                details: () => (<Paragraph>
                                {"Lorem ipsum dolor sit amet, consectetur adipiscing elit. ".repeat(40)}
                            </Paragraph>),
            }), []);
            React.useEffect(() => {
                t.services.drawer.showStep("root");
            }, []);
            return (<DrawerStateContext.Provider value={drawerState}>
                        <DrawerStepsProvider backMap={backMap} services={t.services}>
                            <VStack className="DrawerSteppableContentExamples" gap="spacing-16">
                                <DrawerSteppableContent steps={steps} services={t.services}/>
                                <SteppableComponentStepControl className="DrawerSteppableContentExamples-control" services={t.services} forwardStepKey="details"/>
                            </VStack>
                        </DrawerStepsProvider>
                    </DrawerStateContext.Provider>);
        };
        return <Example />;
    });
});
