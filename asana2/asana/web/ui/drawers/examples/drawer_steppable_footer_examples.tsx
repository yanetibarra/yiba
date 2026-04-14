import { DrawerStepsProvider } from "asana/web/sol/drawers/drawer_steps_provider";
import { lunaWebAppServiceSet } from "asana/web/test_mocks/luna_web_app_service_set/luna_web_app_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { DrawerSteppableFooter } from "asana/web/ui/drawers/drawer_steppable_footer";
import { SteppableComponentStepControl } from "asana/web/ui/drawers/examples/internal/steppable_drawer_step_controls";
import { useDrawerState } from "asana/web/ui/drawers/state/drawer_state";
import { DrawerStateContext } from "asana/web/ui/drawers/state/drawer_state_context";
import { VStack } from "asana/web/ui/stack/v_stack";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "DrawerSteppableFooter",
    category: "Sol drawers",
}, s => s.install(serverAndDatastore).install(lunaWebAppServiceSet), t => {
    example("footer changes with steps", () => {
        const Example: React.FC = () => {
            const drawerState = useDrawerState({
                services: t.services,
                isOpen: true,
                applicationSurfaceIds: null,
            });
            const backMap = React.useMemo(() => ({ root: null, details: "root" }), []);
            const steps = React.useMemo(() => ({
                root: () => (<SecondaryButton services={t.services} size="medium">
                                Continue
                            </SecondaryButton>),
                details: () => (<SecondaryButton services={t.services} size="medium">
                                Done
                            </SecondaryButton>),
            }), []);
            React.useEffect(() => {
                t.services.drawer.showStep("root");
            }, []);
            return (<DrawerStateContext.Provider value={drawerState}>
                        <DrawerStepsProvider backMap={backMap} services={t.services}>
                            <VStack className="DrawerSteppableFooterExamples" gap="spacing-16" align="start">
                                <DrawerSteppableFooter className="DrawerSteppableFooterExamples-footer" steps={steps}/>
                                <SteppableComponentStepControl services={t.services} forwardStepKey="details"/>
                            </VStack>
                        </DrawerStepsProvider>
                    </DrawerStateContext.Provider>);
        };
        return <Example />;
    });
});
