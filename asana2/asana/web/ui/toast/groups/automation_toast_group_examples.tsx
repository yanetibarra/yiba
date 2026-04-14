import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { AutomationToastGroup } from "asana/web/ui/toast/groups/automation_toast_group";
import { ToastGroupItem } from "asana/web/ui/toast/toast_group/toast_group_item";
import { List } from "immutable";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "AutomationToastGroup",
    category: "Automation progress",
}, s => s.install(uiServiceSet), t => {
    const makeToast = (text: string) => (<ToastGroupItem key={text} itemText={text} tooltipContent={text} services={t.services}/>);
    example("single toast", () => (<AutomationToastGroup toasts={List([makeToast('"Triage bugs" rule')])} onRemoveAllAutomation={() => { }} services={t.services}/>));
    example("multiple toasts", () => (<AutomationToastGroup toasts={List([
            makeToast('"Triage bugs" and 3 other rules'),
            makeToast('"Complete task" rule'),
            makeToast('"Move to inbox" rule'),
            makeToast('"Set feature team" and 18 other rules'),
        ])} onRemoveAllAutomation={() => { }} services={t.services}/>));
});
