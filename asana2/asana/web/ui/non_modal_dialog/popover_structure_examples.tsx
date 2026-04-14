import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { LayerPositionContext } from "asana/web/ui/layer_core/context/layer_position_context";
import { Side, Align } from "asana/web/ui/layer_core/layer_anchor";
import { DialogAnchor } from "asana/web/ui/non_modal_dialog/dialog_anchor";
import { NonModalDialog } from "asana/web/ui/non_modal_dialog/non_modal_dialog";
import { PopoverStructure } from "asana/web/ui/non_modal_dialog/popover_structure";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Heading } from "asana/web/ui/typography/heading";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React, { useId } from "react";
examplesSuite({
    name: "PopoverStructure",
    category: "Sol non-modal dialogs",
}, s => s.install(uiServiceSet), t => {
    const aligns: Align[] = [Align.Start, Align.Middle, Align.End];
    const alignsDescription: Record<Align, string> = {
        Start: "to the 'Start'",
        Middle: "to the 'Middle'",
        End: "to the 'End'",
        Stretch: "stretched",
    };
    const sides: Side[] = [Side.Above, Side.Right, Side.Below, Side.Left];
    const sidesDescription: Record<Side, string> = {
        Above: "Above",
        Right: "to the Right of",
        Below: "Below",
        Left: "to the Left of",
    };
    aligns.forEach((layerAlign: Align) => {
        suite(`PopoverStructure with caret aligned ${alignsDescription[layerAlign]}`, () => {
            sides.forEach((layerSide: Side) => {
                example(`Align ${alignsDescription[layerAlign]} and ${sidesDescription[layerSide]} the caret`, () => {
                    const id = useId();
                    return React.createElement(LayerPositionContext.Provider, { value: { layerAlign, layerSide } }, <PopoverStructure>
                                    <VStack gap="spacing-8">
                                        <Heading id={id} level="h4">
                                            My Popover
                                        </Heading>
                                        Popover contents
                                    </VStack>
                                </PopoverStructure>);
                });
            });
        });
    });
    aligns.forEach((layerAlign: Align) => {
        suite(`Accessible Popover dialog with caret aligned ${alignsDescription[layerAlign]}`, () => {
            sides.forEach((layerSide: Side) => {
                example(`Accessible example: Align ${alignsDescription[layerAlign]} and ${sidesDescription[layerSide]} the caret`, () => {
                    const id = useId();
                    const buttonRef = React.useRef<ButtonElement>(null);
                    return (<DialogAnchor renderAnchor={anchorProps => (<SecondaryButton services={t.services} ref={buttonRef} {...anchorProps}>
                                                Open Popover
                                            </SecondaryButton>)} renderDialog={dialogProps => (<NonModalDialog aria-labelledby={id} services={t.services} {...dialogProps}>
                                                <PopoverStructure>
                                                    <VStack gap="spacing-8">
                                                        <Heading id={id} level="h4">
                                                            My Popover
                                                        </Heading>
                                                        Popover contents
                                                    </VStack>
                                                </PopoverStructure>
                                            </NonModalDialog>)} focusAnchor={() => buttonRef.current?.focus()} layerAlign={layerAlign} layerSide={layerSide} onDialogClose={() => { }} services={t.services}/>);
                });
            });
        });
    });
});
