import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { AriaHidden } from "asana/web/ui/a11y/aria_hidden";
import { ScreenReaderDescription } from "asana/web/ui/a11y/screen_reader_description";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { ChevronDownIcon } from "asana/web/ui/icons/chevron_down_icon";
import { PlusMiniIcon } from "asana/web/ui/icons/plus_mini_icon";
import { Align, Side } from "asana/web/ui/layer_core/context/layer_position_context";
import { ControlledDialogAnchor } from "asana/web/ui/non_modal_dialog/controlled_dialog_anchor";
import { NonModalDialog } from "asana/web/ui/non_modal_dialog/non_modal_dialog";
import { PopoverStructure } from "asana/web/ui/non_modal_dialog/popover_structure";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { TooltipAnchor } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import { Heading } from "asana/web/ui/typography/heading";
import { claim } from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ControlledDialogAnchor",
    category: "Sol non-modal dialogs",
}, s => s.install(uiServiceSet), t => {
    example("basic", () => {
        const headingId = claim();
        const buttonRef = React.useRef<ButtonElement>(null);
        const [isOpen, setIsOpen] = React.useState(false);
        return (<>
                    <SecondaryButton services={t.services} onClick={() => setIsOpen(true)} size="medium">
                        open
                    </SecondaryButton>
                    <SecondaryButton services={t.services} onClick={() => setIsOpen(false)} size="medium">
                        close
                    </SecondaryButton>
                    <ControlledDialogAnchor renderAnchor={anchorProps => (<SubtleIconButton {...anchorProps} ref={buttonRef} services={t.services} icon={<ChevronDownIcon />} aria-label="Show menu"/>)} renderDialog={dialogProps => (<NonModalDialog aria-labelledby={headingId} services={t.services} {...dialogProps} onHide={() => {
                    dialogProps.onHide();
                    setIsOpen(false);
                }}>
                                <PopoverStructure>
                                    <Heading level="h4" id={headingId}>
                                        My dialog
                                    </Heading>
                                    <SecondaryButton children="Close dialog" services={t.services} onClick={() => setIsOpen(false)}/>
                                </PopoverStructure>
                            </NonModalDialog>)} layerAlign={Align.Middle} layerSide={Side.Below} services={t.services} focusAnchor={() => buttonRef.current?.focus()} isDialogOpen={isOpen} onDialogClose={() => {
                setIsOpen(false);
            }} onDialogOpen={() => {
                setIsOpen(true);
            }}/>
                </>);
    });
    example("with complex anchor elements", () => {
        const [isOpen, setIsOpen] = React.useState(false);
        const buttonRef = React.useRef<ButtonElement>(null);
        const headingId = claim();
        return (<VStack gap="spacing-16">
                    <div>
                        <p>
                            ScreenReaderDescription renders visually hidden DOM elements for
                            Accessibility.
                        </p>
                        <p>By default, LayerAnchor anchors to the first DOM element.</p>
                        <p>Specifying anchorRef allows for more control over the anchor element.</p>
                    </div>
                    <div>
                        <ControlledDialogAnchor isDialogOpen={isOpen} onDialogClose={() => {
                setIsOpen(false);
            }} onDialogOpen={() => {
                setIsOpen(true);
            }} renderAnchor={anchorProps => (<TooltipAnchor layer={<Tooltip services={t.services} children={<AriaHidden>Filter goals by team.</AriaHidden>}/>} services={t.services}>
                                    <ScreenReaderDescription description="Filter goals by team. Currently filtered to Marketing team." render={id => (<SecondaryButton {...anchorProps} ref={buttonRef} size="medium" icon={<PlusMiniIcon />} services={t.services} aria-describedby={id}>
                                                Marketing team
                                            </SecondaryButton>)} services={t.services}/>
                                </TooltipAnchor>)} renderDialog={dialogProps => (<NonModalDialog aria-labelledby={headingId} services={t.services} {...dialogProps}>
                                    <div style={{ background: "white" }}>
                                        <Heading level="h4" id={headingId}>
                                            My dialog
                                        </Heading>
                                        My dialog contents
                                    </div>
                                </NonModalDialog>)} services={t.services} focusAnchor={() => buttonRef.current?.focus()} anchorRef={buttonRef}/>
                    </div>
                </VStack>);
    });
});
