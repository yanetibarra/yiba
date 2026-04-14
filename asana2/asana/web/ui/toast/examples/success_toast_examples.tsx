import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { CalendarIcon } from "asana/web/ui/icons/calendar_icon";
import { SuccessToast } from "asana/web/ui/toast/success_toast";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "SuccessToast",
    category: "Sol toasts",
}, s => s.install(uiServiceSet), t => {
    function render(content: string, attr: {
        canUndo?: boolean;
        icon?: React.ReactElement;
    }) {
        return (<SuccessToast message={content} onHide={Functions.noop} onUndo={attr.canUndo ? Functions.noop : undefined} services={t.services} icon={attr.icon ? attr.icon : undefined}/>);
    }
    example("simple message", () => {
        return render("Action was successful.", { canUndo: false });
    });
    example("simple message with icon", () => {
        return render("Action was successful.", {
            canUndo: false,
            icon: <CalendarIcon />,
        });
    });
    example("undoable", () => {
        return render("Action was successful.", { canUndo: true });
    });
    example("lengthy message", () => {
        return render("Action was successful, but with a long toast that might go on for a couple lines: one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen.", { canUndo: false });
    });
});
