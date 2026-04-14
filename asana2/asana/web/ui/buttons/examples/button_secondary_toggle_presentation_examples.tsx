import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ButtonSecondaryTogglePresentation } from "asana/web/ui/buttons/presentation/button_secondary_toggle_presentation";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ButtonSecondaryTogglePresentation",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    example("Not selected", () => {
        return (<ButtonSecondaryTogglePresentation services={t.services}>
                    Any
                </ButtonSecondaryTogglePresentation>);
    });
    example("Selected", () => {
        return (<ButtonSecondaryTogglePresentation services={t.services} isPressed>
                    Any
                </ButtonSecondaryTogglePresentation>);
    });
    example("Disabled, not selected", () => {
        return (<ButtonSecondaryTogglePresentation services={t.services} isDisabled>
                    Any
                </ButtonSecondaryTogglePresentation>);
    });
    example("Disabled, selected", () => {
        return (<ButtonSecondaryTogglePresentation services={t.services} isDisabled isPressed>
                    Any
                </ButtonSecondaryTogglePresentation>);
    });
    example("Expanded, not selected", () => {
        return (<ButtonSecondaryTogglePresentation services={t.services} isExpanded>
                    Any
                </ButtonSecondaryTogglePresentation>);
    });
    example("Expanded, selected", () => {
        return (<ButtonSecondaryTogglePresentation services={t.services} isExpanded isPressed>
                    Any
                </ButtonSecondaryTogglePresentation>);
    });
    example("Small size", () => {
        return (<ButtonSecondaryTogglePresentation services={t.services} size="small">
                    Any
                </ButtonSecondaryTogglePresentation>);
    });
    example("Medium size", () => {
        return (<ButtonSecondaryTogglePresentation services={t.services} size="medium">
                    Any
                </ButtonSecondaryTogglePresentation>);
    });
    example("Large size", () => {
        return (<ButtonSecondaryTogglePresentation services={t.services} size="large">
                    Any
                </ButtonSecondaryTogglePresentation>);
    });
    example("Xlarge size", () => {
        return (<ButtonSecondaryTogglePresentation services={t.services} size="xlarge">
                    Any
                </ButtonSecondaryTogglePresentation>);
    });
});
