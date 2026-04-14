import { lunaWebAppServiceSet } from "asana/web/test_mocks/luna_web_app_service_set/luna_web_app_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { DrawerContent } from "asana/web/ui/drawers/drawer_content";
import { DrawerSeparator } from "asana/web/ui/drawers/drawer_separator";
import { VStack } from "asana/web/ui/stack/v_stack";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DrawerSeparator",
    category: "Sol drawers",
}, s => s.install(serverAndDatastore).install(lunaWebAppServiceSet), t => {
    example(`in content`, () => {
        return (<VStack className="DrawerSeparatorExamples">
                    <DrawerContent services={t.services}>
                        <div>First section content</div>
                        <DrawerSeparator />
                        <div>Second section content</div>
                        <DrawerSeparator />
                        <div>Third section content</div>
                    </DrawerContent>
                </VStack>);
    });
});
