import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SuccessLoadingToast } from "asana/web/ui/toast/success_loading_toast";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "SuccessLoadingToast",
    category: "Sol toasts",
}, s => s.install(uiServiceSet), t => {
    function render(content: string, attr: {
        isLoading?: boolean;
        canUndo?: boolean;
    }) {
        return (<SuccessLoadingToast message={content} onHide={Functions.noop} onUndo={attr.canUndo ? Functions.noop : undefined} services={t.services} isLoading={attr.isLoading ?? true}/>);
    }
    example("simple message", () => {
        return render("Action was successful.", { canUndo: false });
    });
    example("undoable", () => {
        return render("Action was successful.", { canUndo: true });
    });
    example("lengthy message", () => {
        return render("Action was successful, but with a long toast that might go on for a couple lines: one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen.", { canUndo: false });
    });
    example("no longer loading message", () => {
        return render("Action was successful, but with a long toast that might go on for a couple lines: one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen.", { canUndo: false, isLoading: false });
    });
});
