import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { Align, Side } from "asana/web/ui/layer_core/context/layer_position_context";
import { LayerBoxStructure } from "asana/web/ui/layer_core/layer_box_structure";
import { DialogAnchor } from "asana/web/ui/non_modal_dialog/dialog_anchor";
import { NonModalDialog } from "asana/web/ui/non_modal_dialog/non_modal_dialog";
import { PopoverStructure } from "asana/web/ui/non_modal_dialog/popover_structure";
import { ScrollableDialog } from "asana/web/ui/non_modal_dialog/scrollable_dialog";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Heading } from "asana/web/ui/typography/heading";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { claim } from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "DialogAnchor",
    category: "Sol non-modal dialogs",
}, s => s.install(uiServiceSet), t => {
    example("with content", () => {
        const headingId = claim();
        const buttonRef = React.useRef<ButtonElement>(null);
        return (<DialogAnchor renderAnchor={anchorProps => (<SecondaryButton services={t.services} ref={buttonRef} {...anchorProps}>
                            Click me
                        </SecondaryButton>)} renderDialog={dialogProps => (<NonModalDialog aria-labelledby={headingId} services={t.services} {...dialogProps}>
                            <>
                                <Heading level="h4" id={headingId}>
                                    My dialog
                                </Heading>
                                My dialog contents
                            </>
                        </NonModalDialog>)} services={t.services} focusAnchor={() => buttonRef.current?.focus()}/>);
    });
    example("with focusable element", () => {
        const headingId = claim();
        const buttonRef = React.useRef<ButtonElement>(null);
        return (<DialogAnchor renderAnchor={anchorProps => (<SecondaryButton services={t.services} ref={buttonRef} {...anchorProps}>
                            Click me
                        </SecondaryButton>)} renderDialog={dialogProps => (<NonModalDialog aria-labelledby={headingId} services={t.services} {...dialogProps}>
                            <>
                                <Heading level="h4" id={headingId}>
                                    My dialog
                                </Heading>
                                <form>
                                    <input />
                                    <button>Example button</button>
                                </form>
                            </>
                        </NonModalDialog>)} services={t.services} focusAnchor={() => buttonRef.current?.focus()}/>);
    });
    example("with layer box structure", () => {
        const headingId = claim();
        const buttonRef = React.useRef<ButtonElement>(null);
        return (<DialogAnchor renderAnchor={anchorProps => (<SecondaryButton services={t.services} ref={buttonRef} {...anchorProps}>
                            {!anchorProps["aria-expanded"] ? "Open me" : "Close me"}
                        </SecondaryButton>)} renderDialog={dialogProps => (<NonModalDialog aria-labelledby={headingId} services={t.services} {...dialogProps}>
                            <LayerBoxStructure>
                                <Heading level="h4" id={headingId}>
                                    My dialog
                                </Heading>
                                <SecondaryButton children="Noop button" services={t.services}/>
                                <SecondaryButton children="Close dialog" services={t.services} onClick={() => dialogProps.onHide()}/>
                            </LayerBoxStructure>
                        </NonModalDialog>)} services={t.services} focusAnchor={() => buttonRef.current?.focus()}/>);
    });
    example("with popover structure", () => {
        const headingId = claim();
        const buttonRef = React.useRef<ButtonElement>(null);
        return (<DialogAnchor renderAnchor={anchorProps => (<SecondaryButton services={t.services} ref={buttonRef} {...anchorProps}>
                            {!anchorProps["aria-expanded"] ? "Open me" : "Close me"}
                        </SecondaryButton>)} renderDialog={dialogProps => (<NonModalDialog aria-labelledby={headingId} services={t.services} {...dialogProps}>
                            <PopoverStructure>
                                <Heading level="h4" id={headingId}>
                                    My dialog
                                </Heading>
                                <SecondaryButton children="Noop button" services={t.services}/>
                                <SecondaryButton children="Close dialog" services={t.services} onClick={() => dialogProps.onHide()}/>
                            </PopoverStructure>
                        </NonModalDialog>)} layerAlign={Align.Middle} layerSide={Side.Below} services={t.services} focusAnchor={() => buttonRef.current?.focus()}/>);
    });
    example("with scrollable dialog", () => {
        const buttonRef = React.useRef<ButtonElement>(null);
        return (<DialogAnchor renderAnchor={anchorProps => (<SecondaryButton services={t.services} ref={buttonRef} {...anchorProps}>
                            {!anchorProps["aria-expanded"] ? "Open me" : "Close me"}
                        </SecondaryButton>)} renderDialog={dialogProps => (<ScrollableDialog ariaLabel="Scrollable dialog example" onHide={dialogProps.onHide} services={t.services}>
                            <VStack gap="spacing-8">
                                <Heading level="h4">Scrollable Dialog Content</Heading>
                                <Paragraph>
                                    This dialog contains long content that demonstrates scrolling
                                    functionality. The dialog has a maximum height and will show a
                                    scrollbar when the content exceeds that height.
                                </Paragraph>
                                <Paragraph>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                                    eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                                    enim ad minim veniam, quis nostrud exercitation ullamco laboris
                                    nisi ut aliquip ex ea commodo consequat.
                                </Paragraph>
                                <Paragraph>
                                    Duis aute irure dolor in reprehenderit in voluptate velit esse
                                    cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
                                    cupidatat non proident, sunt in culpa qui officia deserunt
                                    mollit anim id est laborum.
                                </Paragraph>
                                <Paragraph>
                                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                                    accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                                    quae ab illo inventore veritatis et quasi architecto beatae
                                    vitae dicta sunt explicabo.
                                </Paragraph>
                                <Paragraph>
                                    Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit
                                    aut fugit, sed quia consequuntur magni dolores eos qui ratione
                                    voluptatem sequi nesciunt.
                                </Paragraph>
                                <Paragraph>
                                    Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet,
                                    consectetur, adipisci velit, sed quia non numquam eius modi
                                    tempora incidunt ut labore et dolore magnam aliquam quaerat
                                    voluptatem.
                                </Paragraph>
                            </VStack>
                        </ScrollableDialog>)} services={t.services} focusAnchor={() => buttonRef.current?.focus()}/>);
    });
});
