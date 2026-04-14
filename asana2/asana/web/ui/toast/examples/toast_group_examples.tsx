import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { supportedSentiments, type ToastGroupPresentationSentiment, } from "asana/web/ui/toast/presentation/toast_group_presentation";
import { ToastGroup } from "asana/web/ui/toast/toast_group/toast_group";
import { ToastGroupItem } from "asana/web/ui/toast/toast_group/toast_group_item";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as React from "react";
examplesSuite({
    name: "ToastGroup",
    category: "Sol toasts",
}, s => s.install(uiServiceSet), t => {
    const sentiments = [...supportedSentiments] as ToastGroupPresentationSentiment[];
    function render(sentiment: ToastGroupPresentationSentiment, items: React.ReactNode) {
        return (<ToastGroup sentiment={sentiment} title="Group title" onDismiss={() => { }} services={t.services}>
                    {items}
                </ToastGroup>);
    }
    suite("sentiments", () => {
        sentiments.forEach(sentiment => {
            example(sentiment, () => render(sentiment, <>
                            <ToastGroupItem itemText="First item" tooltipContent="First item" services={t.services}/>
                            <ToastGroupItem itemText="Second item" tooltipContent="Second item" services={t.services}/>
                        </>));
        });
    });
    example("one item", () => render("default", <ToastGroupItem itemText="Single item" tooltipContent="Single item" services={t.services}/>));
    example("many items", () => render("default", <>
                    <ToastGroupItem itemText="First item" tooltipContent="First item" services={t.services}/>
                    <ToastGroupItem itemText="Second item" tooltipContent="Second item" services={t.services}/>
                    <ToastGroupItem itemText="Third item" tooltipContent="Third item" services={t.services}/>
                    <ToastGroupItem itemText="Fourth item" tooltipContent="Fourth item" services={t.services}/>
                    <ToastGroupItem itemText="Fifth item with a much longer label that will truncate" tooltipContent="Fifth item with a much longer label that will truncate" services={t.services}/>
                </>));
});
