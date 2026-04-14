import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PageHeaderMenuButton } from "asana/web/ui/page_headers/menu_button/page_header_menu_button";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "PageHeaderMenuButton",
    category: "Sol page headers",
}, s => s.install(uiServiceSet), t => {
    suite("unexpanded", () => {
        example("default", () => <PageHeaderMenuButton services={t.services}/>);
    });
    suite("expanded", () => {
        example("default", () => <PageHeaderMenuButton services={t.services} isExpanded/>);
    });
});
