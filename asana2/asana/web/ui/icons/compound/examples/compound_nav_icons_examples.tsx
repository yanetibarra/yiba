import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import * as CompoundNavIcons from "asana/web/ui/icons/compound/compound_nav_icons";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "CompoundNavIcons",
    category: "Custom icons",
}, s => s.install(uiServiceSet), t => {
    Object.keys(CompoundNavIcons).forEach((iconName: string) => {
        example(iconName, () => {
            const Icon = (CompoundNavIcons as any)[iconName];
            return <Icon ariaLabel={`aria label for ${iconName}`} services={t.services}/>;
        });
    });
});
