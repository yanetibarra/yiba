import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { RocketIcon } from "asana/web/ui/icons/rocket_icon";
import { ToastDismissButton } from "asana/web/ui/toast/action_buttons/toast_dismiss_button";
import { ToastUndoButton } from "asana/web/ui/toast/action_buttons/toast_undo_button";
import { ToastPresentation, supportedSentiments, type ToastPresentationSentiment, } from "asana/web/ui/toast/presentation/toast_presentation";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "ToastPresentation",
    category: "Sol toasts",
}, s => s.install(uiServiceSet), t => {
    const sentiments = [...supportedSentiments] as ToastPresentationSentiment[];
    function renderExamples(exampleName: string, sentiment: ToastPresentationSentiment, contents: string) {
        example(`${exampleName}`, () => {
            return (<ToastPresentation sentiment={sentiment} services={t.services} dismissButton={<ToastDismissButton onDismiss={Functions.noop} services={t.services}/>}>
                        {contents}
                    </ToastPresentation>);
        });
        example(`${exampleName}, with icon`, () => {
            return (<ToastPresentation sentiment={sentiment} services={t.services} icon={<RocketIcon className="ToastPresentationExamples-icon"/>} dismissButton={<ToastDismissButton onDismiss={Functions.noop} services={t.services}/>}>
                        {contents}
                    </ToastPresentation>);
        });
        example(`${exampleName}, with undoButton`, () => {
            return (<ToastPresentation sentiment={sentiment} services={t.services} dismissButton={<ToastDismissButton onDismiss={Functions.noop} services={t.services}/>} undoButton={<ToastUndoButton onUndo={Functions.noop} onHide={Functions.noop} services={t.services}/>}>
                        {contents}
                    </ToastPresentation>);
        });
        example(`${exampleName}, with icon and undoButton`, () => {
            return (<ToastPresentation sentiment={sentiment} services={t.services} icon={<RocketIcon className="ToastPresentationExamples-icon"/>} dismissButton={<ToastDismissButton onDismiss={Functions.noop} services={t.services}/>} undoButton={<ToastUndoButton onUndo={Functions.noop} onHide={Functions.noop} services={t.services}/>}>
                        {contents}
                    </ToastPresentation>);
        });
    }
    sentiments.forEach(sentiment => {
        renderExamples(sentiment, sentiment, "ToastPresentation accepts any ReactNode as a child.");
    });
    renderExamples("long message", "success-strong", "This is an example of a toast message with a super duper long message that overflows the space provided by the toast.");
    renderExamples("short message", "success-strong", "Short message");
});
