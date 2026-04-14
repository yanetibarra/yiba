import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { CopyTextbox } from "asana/web/ui/forms/textbox_with_button/copy_textbox";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "CopyTextbox",
    withoutMaxWidth: false,
}, s => s.install(uiServiceSet), t => {
    example("standard", () => {
        return (<CopyTextbox text="0/762d693889648c1ceafe860be542c" onClick={Functions.noop} services={t.services}/>);
    });
    example("overflowing", () => {
        return (<CopyTextbox text="0/762d693889648c1ceafe860be542c0/762d693889648c1ceafe860be542c0/762d693889648c1ceafe860be542c" onClick={Functions.noop} services={t.services}/>);
    });
});
