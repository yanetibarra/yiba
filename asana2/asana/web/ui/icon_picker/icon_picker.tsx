import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { LegendBase } from "asana/web/ui/forms/checkable_inputs/legend_base";
import { Scrollable } from "asana/web/ui/scrollable/scrollable";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { Heading } from "asana/web/ui/typography/heading";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface IconPickerProps {
    className?: string;
    shouldShowHeader?: boolean;
    subjectName: string;
    children: React.ReactNode;
    services: UiServiceSet;
}
export const LEGEND_ID = "IconPicker-legend";
export const IconPicker: React.FC<IconPickerProps> = ({ className, subjectName, shouldShowHeader, services, children, }) => {
    const { tx } = services.localization;
    return (<VStack as="fieldset" gap="spacing-8" className={withHighlightSol(cx(className, "IconPicker"))}>
            <ScreenReaderOnly as={LegendBase} data-testid={LEGEND_ID}>
                {tx("Pick an icon for {subjectName}", {
            subjectName,
        })}
            </ScreenReaderOnly>
            {shouldShowHeader && (<VStack>
                    <Heading level="h6" color="default" className="IconPicker-header">
                        {tx("Icon [noun]")}
                    </Heading>
                </VStack>)}
            <Scrollable className="IconPicker-scrollable" services={services}>
                <HStack gap="spacing-4" className={cx("IconPicker-icons", {
            "IconPicker-icons--withoutHeader": !shouldShowHeader,
        })} wrap>
                    {children}
                </HStack>
            </Scrollable>
        </VStack>);
};
IconPicker.displayName = "IconPicker";
