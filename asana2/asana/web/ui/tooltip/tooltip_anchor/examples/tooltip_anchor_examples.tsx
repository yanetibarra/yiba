import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { Switch } from "asana/web/ui/forms/switch/switch";
import { BuildingIcon } from "asana/web/ui/icons/building_icon";
import { PlusMiniIcon } from "asana/web/ui/icons/plus_mini_icon";
import { LinkBase } from "asana/web/ui/link/link_base";
import { KeyboardShortcutLabel } from "asana/web/ui/shortcuts/keyboard_shortcut_label";
import { HStack } from "asana/web/ui/stack/h_stack";
import { TabState } from "asana/web/ui/tabs/state/tab_state";
import { Tab } from "asana/web/ui/tabs/tab";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { type TooltipAnchorProps, TooltipAnchor, SHORT_SHOW_DELAY_MS, LONG_SHOW_DELAY_MS, } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import { Typography } from "asana/web/ui/typography/typography";
import * as UniqueId from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "TooltipAnchor",
    category: "Sol tooltips",
}, s => s.install(uiServiceSet), t => {
    const render = (props: Partial<TooltipAnchorProps> = {}, tooltipText: React.ReactNode = "Tooltip content", children?: React.ReactElement) => {
        return (<TooltipAnchor layer={<Tooltip services={t.services} children={tooltipText}/>} services={t.services} {...props}>
                    {children ?? (<SubtleIconButton aria-label="Show more" size="medium" icon={<PlusMiniIcon />} services={t.services}/>)}
                </TooltipAnchor>);
    };
    example("when tooltip renders additional information for an interactive element", () => {
        return render({}, <>
                    <ScreenReaderOnly>Keyboard shortcut: tab + K</ScreenReaderOnly>
                    <span aria-hidden>
                        <Typography>Show more </Typography>
                        <KeyboardShortcutLabel theme="dark" hasTabKey shortcutKey="K" services={t.services}/>
                    </span>
                </>);
    });
    example("when tooltip labels the anchor", () => {
        return render({ type: "label" }, "Show more");
    });
    example("when tooltip provides additional information for primary button", () => {
        return render({}, "Tooltip on PrimaryButton", <PrimaryButton services={t.services}>PrimaryButton</PrimaryButton>);
    });
    example("when tooltip provides additional information for disabled button", () => {
        return render({}, "You cannot share this project because you have comment only access", <PrimaryButton services={t.services} isDisabled tabIndex={0}>
                    <HStack gap="spacing-4" align="center">
                        <BuildingIcon />
                        Share
                    </HStack>
                </PrimaryButton>);
    });
    example("when tooltip renders on LinkBase", () => {
        return render({}, "Tooltip on LinkBase", <LinkBase href="/" services={t.services}>
                    Go to project
                </LinkBase>);
    });
    example("when tooltip renders on Switch", () => {
        const [isChecked, setIsChecked] = React.useState(false);
        return render({}, "Tooltip on Switch", <Switch id={`switch_id_${UniqueId.claim()}`} checked={isChecked} setChecked={() => setIsChecked(!isChecked)} services={t.services}/>);
    });
    example("when tooltip renders on Tab", () => {
        return render({}, "Tooltip on Tab", <TabState services={t.services}>
                    {state => <Tab label="Notifications" state={state}/>}
                </TabState>);
    });
    example("with short show delay", () => {
        return render({ delayShowMs: SHORT_SHOW_DELAY_MS }, "Does not appear for 300ms after hover");
    });
    example("with long show delay", () => {
        return render({ delayShowMs: LONG_SHOW_DELAY_MS }, "Does not appear for 500ms after hover");
    });
    example("with hide delay", () => {
        return render({ delayHideMs: LONG_SHOW_DELAY_MS }, "Remains open 500ms after hover ends");
    });
});
