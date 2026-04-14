import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { MenuItemPresentation } from "asana/web/ui/menus/presentation/menu_item_presentation";
import { PaginatedMenuPresentation } from "asana/web/ui/menus/presentation/paginated_menu_presentation";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import * as Lists from "luna/web/tsutil/lists";
import React from "react";
examplesSuite({
    name: "PaginatedMenuPresentation",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    const defineExamples = () => {
        example("loading state", () => {
            return (<PaginatedMenuPresentation services={t.services} isLoading onScrollToBottom={Functions.noop}>
                        {Lists.range(15).map(idx => (<MenuItemPresentation services={t.services} key={idx + 1}>
                                {`Item ${idx + 1}`}
                            </MenuItemPresentation>))}
                    </PaginatedMenuPresentation>);
        });
        example("loading state - short list", () => {
            return (<PaginatedMenuPresentation services={t.services} isLoading onScrollToBottom={Functions.noop}>
                        {Lists.range(8).map(idx => (<MenuItemPresentation services={t.services} key={idx + 1}>
                                {`Item ${idx + 1}`}
                            </MenuItemPresentation>))}
                    </PaginatedMenuPresentation>);
        });
    };
    defineExamples();
});
