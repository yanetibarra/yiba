import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { LoadingPlaceholderButton } from "asana/web/ui/buttons/loading_placeholder_button";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "LoadingPlaceholderButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    example("small", () => {
        return <LoadingPlaceholderButton size="small" services={t.services}/>;
    });
    example("medium", () => {
        return <LoadingPlaceholderButton size="medium" services={t.services}/>;
    });
    example("large", () => {
        return <LoadingPlaceholderButton size="large" services={t.services}/>;
    });
    example("xlarge", () => {
        return <LoadingPlaceholderButton size="xlarge" services={t.services}/>;
    });
});
