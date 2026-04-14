import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { FailureToast } from "asana/web/ui/toast/failure_toast";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "FailureToast",
    category: "Sol toasts",
}, s => s.install(uiServiceSet), t => {
    example("short text", () => {
        return (<FailureToast message="Failure message" onHide={Functions.noop} services={t.services}/>);
    });
    example("long text, 6 line clamp (default)", () => {
        return (<FailureToast message={loremIpsum({ sentenceCount: 5 })} onHide={Functions.noop} services={t.services}/>);
    });
    example("long text, 2 line clamp", () => {
        return (<FailureToast message={loremIpsum({ sentenceCount: 5 })} onHide={Functions.noop} services={t.services} maxLines={2}/>);
    });
    example("no spaces", () => {
        return (<FailureToast message={loremIpsum({ sentenceCount: 5 }).replace(/ /g, "")} onHide={Functions.noop} services={t.services}/>);
    });
    example("with undo button", () => {
        return (<FailureToast message="Failure message" onHide={Functions.noop} onUndo={Functions.noop} services={t.services}/>);
    });
});
