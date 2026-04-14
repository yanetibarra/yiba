import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { ModalFooter, type ModalFooterProps } from "asana/web/ui/modal/modal_core/modal_footer";
import { ExampleModalContainer } from "luna/web/example_views/example_modal_container";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ModalFooter",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ModalFooterProps> = {}) {
        const children = (<ModalFooter isBorderHidden={false} primaryButton={<PrimaryButton services={t.services}>Save</PrimaryButton>} secondaryButton={<SecondaryButton services={t.services}>Cancel</SecondaryButton>} isLoading={false} size="small" services={t.services} {...props}/>);
        return (<ExampleModalContainer size={props.size || "small"}>
                    {children}
                </ExampleModalContainer>);
    }
    (["small", "medium", "large", "xlarge"] as const).map(size => {
        example(`size: ${size}`, () => {
            return render({ size });
        });
    });
    example("with isBorderHidden: true", () => {
        return render({ isBorderHidden: true });
    });
    example("with isLoading: true", () => {
        return render({ isLoading: true });
    });
    example("with content", () => {
        return render({ content: "Example text here" });
    });
});
