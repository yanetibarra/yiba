import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Label } from "asana/web/ui/forms/label/label";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "Label",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    example("Basic Label", () => {
        return <Label services={t.services}>Name</Label>;
    });
    example("Optional Label", () => {
        return <Label services={t.services}>Phone number (optional)</Label>;
    });
    example("Required Field Label", () => {
        return (<Label isRequired services={t.services}>
                    Email address
                </Label>);
    });
});
