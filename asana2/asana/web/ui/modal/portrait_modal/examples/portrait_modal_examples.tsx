import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { MessageBannerStyle } from "asana/web/ui/banner/deprecated_message_banner";
import { ErrorText } from "asana/web/ui/forms/error_text";
import { FormRowLayout } from "asana/web/ui/forms/form_row_layout";
import { Label } from "asana/web/ui/forms/label/label";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { SamplePortraitModalImage } from "asana/web/ui/illustrations/portrait_modal_images";
import { ModalMessageBanner } from "asana/web/ui/modal/modal_core/modal_message_banner";
import { PortraitModal, type PortraitModalProps, } from "asana/web/ui/modal/portrait_modal/portrait_modal";
import { Typography } from "asana/web/ui/typography/typography";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "PortraitModal",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<PortraitModalProps> = {}) {
        return renderDialog(props);
    }
    function renderDialog(props: Partial<PortraitModalProps> = {}) {
        const children = "Some text here";
        return (<PortraitModal headingText="Portrait modal heading" isLoading={false} onDismiss={Functions.noop} asset={<div style={{
                    width: "100%",
                    height: "100%",
                    background: "linear-gradient(128deg, rgba(255,88,74,1) 0%, rgba(223,93,255,1) 100%)",
                }}/>} primaryButtonProps={{
                children: "Primary button label",
                onClick: Functions.noop,
            }} services={t.services} {...props}>
                    {children}
                </PortraitModal>);
    }
    example("default", () => {
        return render({});
    });
    example("with Portrait illustration asset", () => {
        return render({ asset: <SamplePortraitModalImage size="medium"/> });
    });
    example("default and hiding cancel button", () => {
        return render({ shouldHideCancelButton: true });
    });
    example("loading", () => {
        return render({ isLoading: true });
    });
    example("cannot dismiss (no cancel button and top right close button, background click doesn't do anything)", () => {
        return render({ onDismiss: null });
    });
    example("custom secondary button", () => {
        return render({
            onDismiss: null,
            secondaryButtonProps: {
                children: "Custom secondary button label",
                onClick: Functions.noop,
            },
        });
    });
    example("with error state", () => {
        const inputId = "unique-portrait-modal-field";
        return render({
            banner: (<ModalMessageBanner style={MessageBannerStyle.Error} size="large">
                        Summary of error message
                    </ModalMessageBanner>),
            children: (<div>
                        <FormRowLayout label={<Label htmlFor={inputId} services={t.services}>
                                    Field name
                                </Label>}>
                            <>
                                <TextInput id={inputId} invalid services={t.services}/>
                                <ErrorText className="ExamplesHelpers-errorMessage">
                                    Detailed error message here
                                </ErrorText>
                            </>
                        </FormRowLayout>
                    </div>),
        });
    });
    example("default, reduced vertical space", () => {
        return <div style={{ width: 1120, height: 300 }}>{renderDialog()}</div>;
    });
    example("with footer content", () => {
        return render({
            footerContent: <Typography size="medium">Some footer content here</Typography>,
        });
    });
    example("long content, reduced vertical space", () => {
        return (<div style={{ width: 1120, height: 300 }}>
                    {renderDialog({
                children: loremIpsum({ sentenceCount: 20 }),
            })}
                </div>);
    });
});
