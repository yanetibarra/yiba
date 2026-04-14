import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Breadcrumb } from "asana/web/ui/breadcrumb/breadcrumb";
import { HiddenLink } from "asana/web/ui/link/hidden_link";
import { Typography } from "asana/web/ui/typography/typography";
import { ContainerDisplay } from "luna/web/testing/examples/example_component_registry";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "Breadcrumb",
    category: "Sol breadcrumbs",
    containerDisplay: ContainerDisplay.FlexRow,
}, s => s.install(uiServiceSet), t => {
    example("dividerSpacing default", () => {
        return (<Breadcrumb dividerSpacing="default" services={t.services}>
                    <HiddenLink href="#" services={t.services}>
                        Organization
                    </HiddenLink>
                    <HiddenLink href="#" services={t.services}>
                        Division
                    </HiddenLink>
                    <HiddenLink href="#" services={t.services}>
                        Team
                    </HiddenLink>
                </Breadcrumb>);
    });
    example("dividerSpacing compact", () => {
        return (<Breadcrumb dividerSpacing="compact" services={t.services}>
                    <HiddenLink href="#" services={t.services}>
                        Organization
                    </HiddenLink>
                    <HiddenLink href="#" services={t.services}>
                        Division
                    </HiddenLink>
                    <HiddenLink href="#" services={t.services}>
                        Team
                    </HiddenLink>
                </Breadcrumb>);
    });
    example("single breadcrumb", () => {
        return (<Breadcrumb services={t.services}>
                    <HiddenLink href="#" services={t.services}>
                        Organization
                    </HiddenLink>
                </Breadcrumb>);
    });
    example("small typography", () => {
        return (<Typography size="small">
                    <Breadcrumb dividerSpacing="compact" services={t.services}>
                        <HiddenLink href="#" services={t.services}>
                            Organization
                        </HiddenLink>
                        <HiddenLink href="#" services={t.services}>
                            Division
                        </HiddenLink>
                        <HiddenLink href="#" services={t.services}>
                            Team
                        </HiddenLink>
                    </Breadcrumb>
                </Typography>);
    });
    example("large typography", () => {
        return (<Typography size="large">
                    <Breadcrumb dividerSpacing="default" services={t.services}>
                        <HiddenLink href="#" services={t.services}>
                            Organization
                        </HiddenLink>
                        <HiddenLink href="#" services={t.services}>
                            Division
                        </HiddenLink>
                        <HiddenLink href="#" services={t.services}>
                            Team
                        </HiddenLink>
                    </Breadcrumb>
                </Typography>);
    });
});
