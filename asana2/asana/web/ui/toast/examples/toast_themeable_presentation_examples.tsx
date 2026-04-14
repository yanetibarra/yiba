import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { AlertIcon } from "asana/web/ui/icons/alert_icon";
import { HStack } from "asana/web/ui/stack/h_stack";
import { ToastThemeablePresentation } from "asana/web/ui/toast/presentation/toast_themeable_presentation";
import { Typography } from "asana/web/ui/typography/typography";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ToastThemeablePresentation",
    category: "Sol toasts",
}, s => s.install(uiServiceSet), t => {
    example(`default`, () => {
        return (<ToastThemeablePresentation className="ToastThemeablePresentationExample" services={t.services}>
                    ToastThemeablePresentation accepts any ReactNode as a child.
                </ToastThemeablePresentation>);
    });
    example(`with custom color theme and complex contents`, () => {
        return (<ToastThemeablePresentation className="ToastThemeablePresentationExamples-warning" services={t.services}>
                    <HStack gap="spacing-8" align="center">
                        <AlertIcon className="ToastThemeablePresentationExamples-warningIcon"/>
                        <Typography color="warning">Project progress is at risk.</Typography>
                    </HStack>
                </ToastThemeablePresentation>);
    });
});
