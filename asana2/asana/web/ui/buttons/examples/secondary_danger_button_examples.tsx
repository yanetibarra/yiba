import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SecondaryDangerButton } from "asana/web/ui/buttons/secondary_danger_button";
import { AlertIcon } from "asana/web/ui/icons/alert_icon";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "SecondaryDangerButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    example("with a label", () => {
        return (<SecondaryDangerButton services={t.services}>Delete project</SecondaryDangerButton>);
    });
    example("with an icon", () => {
        return (<SecondaryDangerButton icon={<AlertIcon />} services={t.services}>
                    Delete project
                </SecondaryDangerButton>);
    });
    example("disabled", () => {
        return (<SecondaryDangerButton icon={<AlertIcon />} isDisabled services={t.services}>
                    Delete project
                </SecondaryDangerButton>);
    });
});
