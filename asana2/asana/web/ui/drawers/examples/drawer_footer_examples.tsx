import { lunaWebAppServiceSet } from "asana/web/test_mocks/luna_web_app_service_set/luna_web_app_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { DrawerFooter } from "asana/web/ui/drawers/drawer_footer";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "DrawerFooter",
    category: "Sol drawers",
}, s => s.install(serverAndDatastore).install(lunaWebAppServiceSet), t => {
    example("default", () => {
        return (<div className="DrawerFooterExamples">
                    <DrawerFooter>
                        <SecondaryButton services={t.services} size="medium">
                            Button
                        </SecondaryButton>
                    </DrawerFooter>
                </div>);
    });
});
