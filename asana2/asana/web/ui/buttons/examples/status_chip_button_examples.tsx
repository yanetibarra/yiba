import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { StatusChipButton } from "asana/web/ui/buttons/pills/status_chip_button";
import { supportedSentiments, type StatusChipSentiment } from "asana/web/ui/chip/status_chip";
import { UserFillMiniIcon } from "asana/web/ui/icons/user_fill_mini_icon";
import { DialogAnchor } from "asana/web/ui/non_modal_dialog/dialog_anchor";
import { ScrollableDialog } from "asana/web/ui/non_modal_dialog/scrollable_dialog";
import { ToggleTip } from "asana/web/ui/tooltip/toggle_tip/toggle_tip";
import { ToggleTipAnchor } from "asana/web/ui/tooltip/toggle_tip/toggle_tip_anchor";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "StatusChipButton",
    category: "Sol status chips",
}, s => s.install(uiServiceSet), t => {
    example("without icon", () => {
        return (<StatusChipButton sentiment="success-strong" label="Status chip button" services={t.services}/>);
    });
    suite("sentiments", () => {
        const sentiments: StatusChipSentiment[] = [...supportedSentiments, "disabled"];
        sentiments.forEach(sentiment => {
            example(`${sentiment}`, () => {
                return (<StatusChipButton sentiment={sentiment} icon={<UserFillMiniIcon />} label="Status chip button" services={t.services}/>);
            });
        });
    });
    example("with ToggleTip", () => {
        return (<ToggleTipAnchor layer={<ToggleTip>Guests do not count against your paid seat count</ToggleTip>} services={t.services}>
                    <StatusChipButton sentiment="default" label="Guest" services={t.services}/>
                </ToggleTipAnchor>);
    });
    example("with ScrollableDialog", () => {
        const buttonRef = React.useRef<ButtonElement>(null);
        return (<DialogAnchor renderAnchor={anchorProps => (<StatusChipButton sentiment="default" label="Guest" services={t.services} ref={buttonRef} {...anchorProps}/>)} renderDialog={dialogProps => (<ScrollableDialog ariaLabel="Guest information" onHide={dialogProps.onHide} services={t.services}>
                            Guests do not count against your paid seat count
                        </ScrollableDialog>)} services={t.services} focusAnchor={() => buttonRef.current?.focus()}/>);
    });
});
