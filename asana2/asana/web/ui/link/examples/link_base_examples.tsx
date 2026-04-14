import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ButtonPrimaryPresentation } from "asana/web/ui/buttons/presentation/button_primary_presentation";
import { type LinkBaseProps, LinkBase } from "asana/web/ui/link/link_base";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "LinkBase",
    category: "Sol links",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<LinkBaseProps> = {}) {
        return (<LinkBase href="/" services={t.services} {...props}>
                    Go to project
                </LinkBase>);
    }
    example("default", () => {
        return render();
    });
    example("with invalid href: it doesn't render the link", () => {
        return render({ href: "javascript:alert('bloop')" });
    });
    example("base link that looks like a PrimaryButton", () => {
        const { tx } = t.services.localization;
        const ExampleComponent = () => {
            return (<ButtonPrimaryPresentation as={LinkBase} href="http://google.com" services={t.services}>
                        {tx("Continue [verb]")}
                    </ButtonPrimaryPresentation>);
        };
        return <ExampleComponent />;
    });
});
