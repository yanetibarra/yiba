import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { Switch } from "asana/web/ui/forms/switch/switch";
import { PlusMiniIcon } from "asana/web/ui/icons/plus_mini_icon";
import { HStack } from "asana/web/ui/stack/h_stack";
import { ConditionalTooltipAnchor, type ConditionalTooltipAnchorProps, } from "asana/web/ui/tooltip/conditional_tooltip_anchor/conditional_tooltip_anchor";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import * as UniqueId from "asana/web/ui/util/unique_id";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ConditionalTooltipAnchor",
    category: "Sol tooltips",
}, s => s.install(uiServiceSet), t => {
    const render = (props: Partial<ConditionalTooltipAnchorProps> = {}, tooltipText: React.ReactNode = "Tooltip content", children?: React.ReactElement) => {
        return (<ConditionalTooltipAnchor layer={<Tooltip services={t.services} children={tooltipText}/>} services={t.services} {...props}>
                    {children ?? (<SubtleIconButton aria-label="Show more" size="medium" icon={<PlusMiniIcon />} services={t.services}/>)}
                </ConditionalTooltipAnchor>);
    };
    example("When the tooltip anchor is disabled then it will not be shown.", () => {
        const [isChecked, setIsChecked] = React.useState(false);
        return (<HStack align="center" gap="spacing-16">
                    <Switch id={`switch_id_${UniqueId.claim()}`} checked={isChecked} setChecked={() => setIsChecked(!isChecked)} services={t.services}/>
                    {render({ isTooltipEnabled: !isChecked }, "Use the switch to enable the button", <PrimaryButton tabIndex={0} isDisabled={!isChecked} services={t.services}>
                            Button
                        </PrimaryButton>)}
                </HStack>);
    });
});
