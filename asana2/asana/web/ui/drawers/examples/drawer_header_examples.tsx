import { lunaWebAppServiceSet } from "asana/web/test_mocks/luna_web_app_service_set/luna_web_app_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { DrawerHeader } from "asana/web/ui/drawers/drawer_header";
import { useDrawerState } from "asana/web/ui/drawers/state/drawer_state";
import { DrawerStateContext } from "asana/web/ui/drawers/state/drawer_state_context";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "DrawerHeader",
    category: "Sol drawers",
}, s => s.install(serverAndDatastore).install(lunaWebAppServiceSet), t => {
    const ExampleComponent: React.FC<{
        title: string;
        headingId: string;
    }> = ({ title, headingId, }) => {
        const drawerState = useDrawerState({
            services: t.services,
            isOpen: true,
            headingId,
            disableHeadingAutoFocus: true,
            applicationSurfaceIds: null,
        });
        return (<div className="DrawerHeaderExamples">
                    <DrawerStateContext.Provider value={drawerState}>
                        <DrawerHeader title={title} services={t.services}/>
                    </DrawerStateContext.Provider>
                </div>);
    };
    example("default", () => {
        return <ExampleComponent title="Last updated 2 days ago" headingId="heading-id"/>;
    });
    example("overflowing title", () => {
        return (<ExampleComponent title="This is a very long drawer title that will definitely overflow and demonstrate the truncation with tooltip functionality" headingId="overflowing-heading-id"/>);
    });
});
