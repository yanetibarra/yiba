import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Checkbox } from "asana/web/ui/forms/checkable_inputs/checkbox";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "Checkbox",
    category: "Sol forms - inputs",
}, s => s.install(uiServiceSet), t => {
    example("Not Checked", () => {
        return <Checkbox checked={false} onChange={Functions.noop} services={t.services}/>;
    });
    example("Checked", () => {
        return <Checkbox checked onChange={Functions.noop} services={t.services}/>;
    });
    example("Checked Disabled", () => {
        return <Checkbox checked disabled onChange={Functions.noop} services={t.services}/>;
    });
    example("Not Checked Disabled", () => {
        return (<Checkbox checked={false} disabled onChange={Functions.noop} services={t.services}/>);
    });
    example("Partially Checked", () => {
        return (<Checkbox checked isIndeterminate onChange={Functions.noop} services={t.services}/>);
    });
    example("Partially Checked Disabled", () => {
        return (<Checkbox checked isIndeterminate disabled onChange={Functions.noop} services={t.services}/>);
    });
});
