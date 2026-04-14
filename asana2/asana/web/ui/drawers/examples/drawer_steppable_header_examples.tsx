import { DrawerStepsProvider } from "asana/web/sol/drawers/drawer_steps_provider";
import { lunaWebAppServiceSet } from "asana/web/test_mocks/luna_web_app_service_set/luna_web_app_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { DrawerSteppableHeader } from "asana/web/ui/drawers/drawer_steppable_header";
import { SteppableComponentStepControl } from "asana/web/ui/drawers/examples/internal/steppable_drawer_step_controls";
import { useDrawerState } from "asana/web/ui/drawers/state/drawer_state";
import { DrawerStateContext } from "asana/web/ui/drawers/state/drawer_state_context";
import { VStack } from "asana/web/ui/stack/v_stack";
import { example, beforeEach } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "DrawerSteppableHeader",
    category: "Sol drawers",
}, s => s.install(serverAndDatastore).install(lunaWebAppServiceSet), t => {
    beforeEach(() => {
        t.services.drawer.showStep("root");
    });
    const backMap = {
        root: null,
        details: "root",
    };
    const ExampleComponent: React.FC<{
        steps: Record<string, {
            title: string;
            preventDefaultFocus: boolean;
        }>;
    }> = ({ steps }) => {
        const drawerState = useDrawerState({
            services: t.services,
            isOpen: true,
            applicationSurfaceIds: null,
        });
        return (<DrawerStateContext.Provider value={drawerState}>
                    <DrawerStepsProvider backMap={backMap} services={t.services}>
                        <VStack className="DrawerSteppableHeaderExamples" gap="spacing-16" align="start">
                            <DrawerSteppableHeader className="DrawerSteppableHeaderExamples-header" steps={steps} services={t.services}/>
                            <SteppableComponentStepControl services={t.services} forwardStepKey="details"/>
                        </VStack>
                    </DrawerStepsProvider>
                </DrawerStateContext.Provider>);
    };
    example("two steps with manual controls", () => {
        const steps = React.useMemo(() => ({
            root: { title: "Overview", preventDefaultFocus: true },
            details: { title: "Details", preventDefaultFocus: true },
        }), []);
        return <ExampleComponent steps={steps}/>;
    });
    example("overflowing title", () => {
        const steps = React.useMemo(() => ({
            root: {
                title: "This is a very long step title that will definitely overflow and demonstrate the truncation with tooltip functionality in the steppable header",
                preventDefaultFocus: true,
            },
            details: {
                title: "Another long title for the details step that also demonstrates overflow behavior",
                preventDefaultFocus: true,
            },
        }), []);
        return <ExampleComponent steps={steps}/>;
    });
});
