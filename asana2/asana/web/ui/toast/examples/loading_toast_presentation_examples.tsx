import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LoadingIndicator } from "asana/web/ui/loading_indicator/loading_indicator";
import { ToastDismissButton } from "asana/web/ui/toast/action_buttons/toast_dismiss_button";
import { ToastUndoButton } from "asana/web/ui/toast/action_buttons/toast_undo_button";
import { LoadingToastPresentation, supportedSentiments, type LoadingToastPresentationSentiment, } from "asana/web/ui/toast/presentation/loading_toast_presentation";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "LoadingToastPresentation",
    category: "Sol toasts",
}, s => s.install(uiServiceSet), t => {
    const sentiments = [...supportedSentiments] as LoadingToastPresentationSentiment[];
    function renderExamples(exampleName: string, sentiment: LoadingToastPresentationSentiment, contents: string) {
        example(`${exampleName}`, () => {
            return (<LoadingToastPresentation sentiment={sentiment} services={t.services} loadingIndicator={<LoadingIndicator className="LoadingToastPresentationExamples-loadingIndicator"/>}>
                        {contents}
                    </LoadingToastPresentation>);
        });
        example(`${exampleName}, with dismissButton`, () => {
            return (<LoadingToastPresentation sentiment={sentiment} services={t.services} loadingIndicator={<LoadingIndicator className="LoadingToastPresentationExamples-loadingIndicator"/>} dismissButton={<ToastDismissButton onDismiss={Functions.noop} services={t.services}/>}>
                        {contents}
                    </LoadingToastPresentation>);
        });
        example(`${exampleName}, with undoButton`, () => {
            return (<LoadingToastPresentation sentiment={sentiment} services={t.services} loadingIndicator={<LoadingIndicator className="LoadingToastPresentationExamples-loadingIndicator"/>} undoButton={<ToastUndoButton onUndo={Functions.noop} onHide={Functions.noop} services={t.services}/>}>
                        {contents}
                    </LoadingToastPresentation>);
        });
        example(`${exampleName}, with dismissButton, and undoButton`, () => {
            return (<LoadingToastPresentation sentiment={sentiment} services={t.services} loadingIndicator={<LoadingIndicator className="LoadingToastPresentationExamples-loadingIndicator"/>} dismissButton={<ToastDismissButton onDismiss={Functions.noop} services={t.services}/>} undoButton={<ToastUndoButton onUndo={Functions.noop} onHide={Functions.noop} services={t.services}/>}>
                        {contents}
                    </LoadingToastPresentation>);
        });
    }
    sentiments.forEach(sentiment => {
        renderExamples(sentiment, sentiment, "LoadingToastPresentation accepts any ReactNode as a child.");
    });
    renderExamples("long message", "success-strong", "This is an example of a toast message with a super duper long message that overflows the space provided by the toast.");
    renderExamples("short message", "success-strong", "Short message");
});
