import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type FormElementButtonProps, FormElementButton, } from "asana/web/ui/forms/form_element_button";
import { ChevronDownIcon } from "asana/web/ui/icons/chevron_down_icon";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "FormElementButton",
    category: "Sol forms - other",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(overrideProps: Partial<FormElementButtonProps>) {
        return (<FormElementButton tabIndex={0} services={t.services} {...overrideProps}>
                    {overrideProps.children ? overrideProps.children : "Example"}
                </FormElementButton>);
    }
    function renderSuite(overrideProps: Partial<FormElementButtonProps>) {
        example("Default", () => {
            return render({
                ...overrideProps,
            });
        });
        example("Default with user-generated content", () => {
            return render({
                rightIcon: <ChevronDownIcon />,
                children: [
                    <InlineText key="label" overflow="truncate" size="medium">
                            Team Rocket
                        </InlineText>,
                ],
                ...overrideProps,
            });
        });
        example("Disabled", () => {
            return render({
                isDisabled: true,
                ...overrideProps,
            });
        });
        example("Expanded", () => {
            return render({
                "aria-expanded": true,
                ...overrideProps,
            });
        });
        example("Invalid", () => {
            return render({
                "aria-invalid": true,
                ...overrideProps,
            });
        });
        example("Small", () => {
            return render({
                size: "small",
                ...overrideProps,
            });
        });
    }
    suite("Secondary (Default)", () => {
        renderSuite({});
    });
    suite("Subtle", () => {
        renderSuite({
            style: "subtle",
        });
    });
});
