import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ToastDismissButton } from "asana/web/ui/toast/action_buttons/toast_dismiss_button";
import { ToastGroupVisibilityToggleButton } from "asana/web/ui/toast/action_buttons/toast_group_visibility_toggle_button";
import { ToastGroupPresentation, supportedSentiments, type ToastGroupPresentationSentiment, } from "asana/web/ui/toast/presentation/toast_group_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import * as React from "react";
examplesSuite({
    name: "ToastGroupPresentation",
    category: "Sol toasts",
}, s => s.install(uiServiceSet), t => {
    const sentiments = [...supportedSentiments] as ToastGroupPresentationSentiment[];
    suite("group without dismiss", () => {
        sentiments.forEach(sentiment => {
            example(`${sentiment}`, () => {
                const [isExpanded, setIsExpanded] = React.useState(false);
                return (<ToastGroupPresentation title="Group title" sentiment={sentiment} services={t.services} isExpanded={isExpanded} toggleButton={<ToastGroupVisibilityToggleButton isExpanded={isExpanded} services={t.services} onToggleVisibility={() => {
                            setIsExpanded(prevIsExpanded => !prevIsExpanded);
                        }}/>}>
                            ToastGroupPresentation accepts any ReactNode as a child.
                        </ToastGroupPresentation>);
            });
        });
    });
    suite("group with dismiss", () => {
        sentiments.forEach(sentiment => {
            example(`${sentiment}, with dismissButton`, () => {
                const [isExpanded, setIsExpanded] = React.useState(false);
                return (<ToastGroupPresentation title="Group title" sentiment={sentiment} services={t.services} dismissButton={<ToastDismissButton onDismiss={Functions.noop} services={t.services}/>} isExpanded={isExpanded} toggleButton={<ToastGroupVisibilityToggleButton isExpanded={isExpanded} services={t.services} onToggleVisibility={() => {
                            setIsExpanded(prevIsExpanded => !prevIsExpanded);
                        }}/>}>
                            ToastGroupPresentation accepts any ReactNode as a child.
                        </ToastGroupPresentation>);
            });
        });
    });
});
