import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PaginatedSelectPresentation } from "asana/web/ui/forms/selects/presentation/paginated_select_presentation";
import { SingleSelectItemPresentation } from "asana/web/ui/forms/selects/presentation/single_select_item_presentation";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import * as Lists from "luna/web/tsutil/lists";
import React from "react";
examplesSuite({
    name: "PaginatedSelectPresentation",
    category: "Sol forms - selects",
}, s => s.install(uiServiceSet), t => {
    const defineExamples = () => {
        example("loading state", () => {
            return (<PaginatedSelectPresentation services={t.services} isLoading onLoadMore={Functions.noop}>
                        {Lists.range(15).map(idx => (<SingleSelectItemPresentation services={t.services} isSelected={idx === 0} key={idx + 1}>
                                {`Item ${idx + 1}`}
                            </SingleSelectItemPresentation>))}
                    </PaginatedSelectPresentation>);
        });
        example("loading state - short list", () => {
            return (<PaginatedSelectPresentation services={t.services} isLoading onLoadMore={Functions.noop}>
                        {Lists.range(8).map(idx => (<SingleSelectItemPresentation services={t.services} isSelected={idx === 0} key={idx + 1}>
                                {`Item ${idx + 1}`}
                            </SingleSelectItemPresentation>))}
                    </PaginatedSelectPresentation>);
        });
    };
    defineExamples();
});
