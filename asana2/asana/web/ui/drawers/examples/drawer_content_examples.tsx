import { lunaWebAppServiceSet } from "asana/web/test_mocks/luna_web_app_service_set/luna_web_app_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { DrawerContent } from "asana/web/ui/drawers/drawer_content";
import { VStack } from "asana/web/ui/stack/v_stack";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
const shortContent = "This is short content.";
const longContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. ".repeat(50);
examplesSuite({
    name: "DrawerContent",
    category: "Sol drawers",
}, s => s.install(serverAndDatastore).install(lunaWebAppServiceSet), t => {
    example("not scrollable", () => {
        return (<VStack className="DrawerContentExamples">
                    <DrawerContent services={t.services}>{shortContent}</DrawerContent>
                </VStack>);
    });
    example("scrollable", () => {
        return (<VStack className="DrawerContentExamples">
                    <DrawerContent services={t.services}>{longContent}</DrawerContent>
                </VStack>);
    });
});
