import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ToastUndoButton } from "asana/web/ui/toast/action_buttons/toast_undo_button";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ToastUndoButton",
    category: "Sol toasts",
}, s => s.install(uiServiceSet), t => {
    example("default button", () => {
        return <ToastUndoButton onUndo={() => { }} onHide={() => { }} services={t.services}/>;
    });
});
