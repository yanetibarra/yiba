import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type ModalScrollableTabListPresentationProps, ModalScrollableTabListPresentation, } from "asana/web/ui/modal/modal_core/modal_scrollable_tab_list_presentation";
import { TabListBase } from "asana/web/ui/tabs/base/tab_list_base";
import { TabState } from "asana/web/ui/tabs/state/tab_state";
import { Tab } from "asana/web/ui/tabs/tab";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ModalScrollableTabListPresentation",
    category: "Sol modals",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ModalScrollableTabListPresentationProps>, tabLabels: string[] = ["Profile", "Notifications", "Account"]) {
        return (<TabState services={t.services}>
                    {state => (<TabListBase as={ModalScrollableTabListPresentation} services={t.services} state={state} size="medium" aria-label="Settings" {...props}>
                            {tabLabels.map(label => (<Tab key={label} label={label} state={state}/>))}
                        </TabListBase>)}
                </TabState>);
    }
    (["small", "medium", "large", "xlarge"] as const).forEach(size => {
        suite(`${size}`, () => {
            example(`${size}, default tabs`, () => {
                return render({ size });
            });
            example(`${size}, many tabs`, () => {
                const manyTabLabels = [
                    "Profile",
                    "Notifications",
                    "Email forwarding",
                    "Account",
                    "Security",
                    "Privacy",
                    "Data export",
                    "Billing",
                ];
                return <div style={{ width: 360 }}>{render({ size }, manyTabLabels)}</div>;
            });
            example(`${size}, single tab`, () => {
                return render({ size }, ["Settings"]);
            });
            example(`${size}, tabs with long labels`, () => {
                const longLabels = [
                    "General configuration settings",
                    "Advanced notification preferences",
                    "Third-party integrations and API",
                ];
                return <div style={{ width: 400 }}>{render({ size }, longLabels)}</div>;
            });
        });
    });
});
