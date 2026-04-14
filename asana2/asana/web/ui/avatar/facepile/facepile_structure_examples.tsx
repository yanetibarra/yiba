import { asanaServiceSet } from "asana/web/test_mocks/asana_service_set/asana_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { type FacepileStructureProps, FacepileStructure, } from "asana/web/ui/avatar/facepile/facepile_structure";
import { AvatarIllustration } from "asana/web/ui/avatar/illustration/avatar_illustration";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "FacepileStructure",
    category: "Sol avatars",
}, s => s.install(serverAndDatastore).install(asanaServiceSet), t => {
    function render(overrideProps?: Partial<FacepileStructureProps>) {
        return (<FacepileStructure services={t.services} {...overrideProps}>
                    <AvatarIllustration color="blue" size="small" personStyle={2}/>
                    <AvatarIllustration color="purple" size="small" personStyle={4}/>
                    <AvatarIllustration color="green" size="small" personStyle={6}/>
                    <AvatarIllustration color="orange" size="small" personStyle={8}/>
                </FacepileStructure>);
    }
    example("renders", () => {
        return render({});
    });
});
