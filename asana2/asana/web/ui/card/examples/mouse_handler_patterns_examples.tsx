import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { ButtonBase } from "asana/web/ui/buttons/base/button_base";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { MouseHandlerCard } from "asana/web/ui/card/mouse_handler_card";
import { ChevronRightIcon } from "asana/web/ui/icons/chevron_right_icon";
import { TrashIcon } from "asana/web/ui/icons/trash_icon";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { Heading } from "asana/web/ui/typography/heading";
import { Paragraph } from "asana/web/ui/typography/paragraph";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import { useCallback } from "react";
examplesSuite({ name: "MouseHandlerPatterns", category: "Sol cards" }, s => s.install(uiServiceSet), t => {
    example("Pattern 1 - Mouse-only click affordance; redundant visible, accessible button", () => {
        const openTask = useCallback(() => {
            alert("Opening Some task");
        }, []);
        const deleteTask = useCallback(() => {
            alert("Deleting Some task");
        }, []);
        return (<MouseHandlerCard className="MouseHandlerPatternsExamples-card" onClick={event => {
                if (!event.defaultPrevented) {
                    openTask();
                }
            }}>
                        <VStack gap="spacing-8">
                            <HStack gap="spacing-12" justify="space-between">
                                <Heading level="h5">Some task</Heading>
                                <HStack gap="spacing-8">
                                    <SubtleIconButton aria-label="Delete" icon={<TrashIcon />} onClick={event => {
                event.preventDefault();
                deleteTask();
            }} services={t.services}/>
                                    <SubtleIconButton aria-label="Open task" icon={<ChevronRightIcon />} onClick={event => {
                event.preventDefault();
                openTask();
            }} services={t.services}/>
                                </HStack>
                            </HStack>
                            <Paragraph>
                                The entire card is a mouse-only affordance for opening the task.
                                Because the card isn't a semantic button, it's okay to nest other
                                clickable elements.
                            </Paragraph>
                            <Paragraph>
                                However, we need to provide an accessible way to open the task via
                                keyboard or screenreader, too. In this case, that's done by
                                including a separate, visible, Open button, seen on the right side.
                            </Paragraph>
                        </VStack>
                    </MouseHandlerCard>);
    });
    example("Pattern 2 - Mouse-only click affordance; hidden, accessible button", () => {
        const openTask = useCallback(() => {
            alert("Opening Some other task");
        }, []);
        const deleteTask = useCallback(() => {
            alert("Deleting Some other task");
        }, []);
        return (<MouseHandlerCard className="MouseHandlerPatternsExamples-card" onClick={event => {
                if (!event.defaultPrevented) {
                    openTask();
                }
            }}>
                    <VStack gap="spacing-8">
                        <HStack gap="spacing-12" justify="space-between">
                            <Heading level="h5">Some other task</Heading>
                            <HStack gap="spacing-8">
                                <ScreenReaderOnly>
                                    
                                    <ButtonBase className="MouseHandlerPatternsExamples-accessibleButton" onClick={event => {
                event.preventDefault();
                openTask();
            }} services={t.services}>
                                        Open Some other task
                                    </ButtonBase>
                                </ScreenReaderOnly>
                                <SubtleIconButton aria-label="Delete" icon={<TrashIcon />} onClick={event => {
                event.preventDefault();
                deleteTask();
            }} services={t.services}/>
                            </HStack>
                        </HStack>
                        <Paragraph>
                            The entire card is a mouse-only affordance for opening the task. Because
                            the card isn't a semantic button, it's okay to nest other clickable
                            elements.
                        </Paragraph>
                        <Paragraph />
                        <Paragraph>
                            However, we need to provide an accessible way to open the task via
                            keyboard or screenreader, too. In this case, that's done by including an
                            invisible button that's tabbable and accessible to screenreaders.
                        </Paragraph>
                        <Paragraph>
                            When the invisible button is focused, we show a focus ring around the
                            entire card.
                        </Paragraph>
                    </VStack>
                </MouseHandlerCard>);
    });
});
