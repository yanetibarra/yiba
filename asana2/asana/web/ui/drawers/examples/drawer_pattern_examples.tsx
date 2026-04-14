import type DrawerService from "asana/web/services/drawer_service";
import { DrawerServiceImpl } from "asana/web/services_impl/drawer_service_impl";
import { lunaWebAppServiceSet } from "asana/web/test_mocks/luna_web_app_service_set/luna_web_app_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { OverlayDrawerPatternExample } from "asana/web/ui/drawers/examples/internal/overlay_drawer_pattern_example";
import { PushDrawerPatternExample } from "asana/web/ui/drawers/examples/internal/push_drawer_pattern_example";
import { SteppableDrawerCustomFocusPatternExample } from "asana/web/ui/drawers/examples/internal/steppable_drawer_custom_focus_pattern_example";
import { SteppableDrawerPatternExample } from "asana/web/ui/drawers/examples/internal/steppable_drawer_pattern_example";
import { SteppableDrawerTwoStepsDownPatternExample } from "asana/web/ui/drawers/examples/internal/steppable_drawer_two_steps_down_pattern_example";
import { example, beforeEach } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "DrawerPattern",
    category: "Sol drawers",
    ownership: "Sol",
}, s => s.install(serverAndDatastore).install(lunaWebAppServiceSet), t => {
    beforeEach(() => {
        (t.services.drawer as DrawerService) = DrawerServiceImpl.getInstance();
        t.services.drawer.getApplicationSurfaceIds = () => null;
    });
    example("Overlay drawer", () => {
        return <OverlayDrawerPatternExample services={t.services}/>;
    });
    example("Push drawer", () => {
        return <PushDrawerPatternExample services={t.services}/>;
    });
    example("Steppable drawer", () => {
        return <SteppableDrawerPatternExample services={t.services}/>;
    });
    example("Steppable drawer with 2 steps down", () => {
        return <SteppableDrawerTwoStepsDownPatternExample services={t.services}/>;
    });
    example("Steppable drawer with custom pane focus behavior", () => {
        return <SteppableDrawerCustomFocusPatternExample services={t.services}/>;
    });
});
