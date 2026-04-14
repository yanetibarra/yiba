import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { HiddenLink } from "asana/web/ui/link/hidden_link";
import { NavBase } from "asana/web/ui/navs/nav_base";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "NavBase",
    category: "Sol navs",
}, s => s.install(uiServiceSet), t => {
    example("Native <nav>", () => {
        return (<NavBase services={t.services} aria-label="Breadcrumb">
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
                </NavBase>);
    });
    example("Non-native nav (<div role='navigation'>)", () => {
        return (<NavBase as="div" services={t.services} aria-label="Breadcrumb">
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
                </NavBase>);
    });
});
