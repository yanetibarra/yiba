import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PaginatedSelect } from "asana/web/ui/forms/selects/select/paginated_select";
import { SingleSelectItem } from "asana/web/ui/forms/selects/select_item/single_select_item";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import * as Lists from "luna/web/tsutil/lists";
examplesSuite({
    name: "PaginatedSelect",
    category: "Sol forms - selects",
}, s => s.install(uiServiceSet), t => {
    example("loading state", () => {
        const { services } = t;
        return (<PaginatedSelect onHide={() => { }} focusOnMount={false} selectionType="single" services={services} isLoading onLoadMore={Functions.noop}>
                    {...Lists.range(15).map(idx => (<SingleSelectItem onItemSelect={() => { }} services={services} isSelected={idx === 0} key={idx + 1} parentFileName="paginated_select_examples.tsx">
                            {`Item ${idx + 1}`}
                        </SingleSelectItem>))}
                </PaginatedSelect>);
    });
    example("loading state - short list", () => {
        const { services } = t;
        return (<PaginatedSelect onHide={() => { }} focusOnMount={false} selectionType="single" services={services} isLoading onLoadMore={Functions.noop}>
                    {...Lists.range(8).map(idx => (<SingleSelectItem onItemSelect={() => { }} services={services} isSelected={idx === 0} key={idx + 1} parentFileName="paginated_select_examples.tsx">
                            {`Item ${idx + 1}`}
                        </SingleSelectItem>))}
                </PaginatedSelect>);
    });
});
