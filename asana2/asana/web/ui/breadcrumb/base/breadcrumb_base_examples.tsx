import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { BreadcrumbBase } from "asana/web/ui/breadcrumb/base/breadcrumb_base";
import { HiddenLink } from "asana/web/ui/link/hidden_link";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "BreadcrumbBase",
    category: "Sol breadcrumbs",
}, s => s.install(uiServiceSet), t => {
    example("Native <nav>", () => {
        return (<BreadcrumbBase services={t.services}>
                    <ul>
                        <li>
                            <HiddenLink href="#" services={t.services}>
                                Home
                            </HiddenLink>
                        </li>
                        <li>
                            <HiddenLink href="#" services={t.services}>
                                About
                            </HiddenLink>
                        </li>
                    </ul>
                </BreadcrumbBase>);
    });
    example("Non-native nav (<div role='navigation'>)", () => {
        return (<BreadcrumbBase as="div" services={t.services}>
                    <ul>
                        <li>
                            <HiddenLink href="#" services={t.services}>
                                Home
                            </HiddenLink>
                        </li>
                        <li>
                            <HiddenLink href="#" services={t.services}>
                                About
                            </HiddenLink>
                        </li>
                    </ul>
                </BreadcrumbBase>);
    });
});
