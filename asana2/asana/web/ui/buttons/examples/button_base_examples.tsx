import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ButtonBase } from "asana/web/ui/buttons/base/button_base";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ButtonBase",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    example("div button", () => {
        return <ButtonBase services={t.services}>Click me!</ButtonBase>;
    });
    example("span button", () => {
        return (<ButtonBase as="span" services={t.services}>
                    Click me!
                </ButtonBase>);
    });
    example("disabled button", () => {
        return (<ButtonBase isDisabled services={t.services}>
                    I guess click me
                </ButtonBase>);
    });
});
