import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PaginatedMenu } from "asana/web/ui/menus/menu/paginated_menu";
import { MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import * as Lists from "luna/web/tsutil/lists";
examplesSuite({
    name: "PaginatedMenu",
    category: "Sol menus",
}, s => s.install(uiServiceSet), t => {
    example("loading state", () => {
        const { services } = t;
        return (<PaginatedMenu onHide={() => { }} focusOnMount={false} services={services} isLoading onScrollToBottom={Functions.noop}>
                    {...Lists.range(15).map(idx => (<MenuItem onItemSelect={() => { }} services={services} key={idx + 1} parentFileName="paginated_menu_examples.tsx">
                            {`Item ${idx + 1}`}
                        </MenuItem>))}
                </PaginatedMenu>);
    });
    example("loading state - short list", () => {
        const { services } = t;
        return (<PaginatedMenu onHide={() => { }} focusOnMount={false} services={services} isLoading onScrollToBottom={Functions.noop}>
                    {...Lists.range(8).map(idx => (<MenuItem onItemSelect={() => { }} services={services} key={idx + 1} parentFileName="paginated_menu_examples.tsx">
                            {`Item ${idx + 1}`}
                        </MenuItem>))}
                </PaginatedMenu>);
    });
});
