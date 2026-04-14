import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ButtonGroup } from "asana/web/ui/buttons/button_group/button_group";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { SubtleButton } from "asana/web/ui/buttons/subtle_button";
import { SubtleToggleButton } from "asana/web/ui/buttons/subtle_toggle_button";
import { ChevronDownMiniIcon } from "asana/web/ui/icons/chevron_down_mini_icon";
import { SHORT_SHOW_DELAY_MS } from "asana/web/ui/layer_core/use_throttled_position";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { MenuAnchor } from "asana/web/ui/menus/util/menu_anchor";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { TooltipAnchor } from "asana/web/ui/tooltip/tooltip_anchor/tooltip_anchor";
import cx from "asana/web/ui/util/class_names";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
examplesSuite({ name: "ButtonGroup", category: "Sol buttons" }, s => s.install(uiServiceSet), t => {
    example("with three buttons", () => {
        return (<ButtonGroup>
                    <SecondaryButton services={t.services}>One</SecondaryButton>
                    <SecondaryButton services={t.services}>Two</SecondaryButton>
                    <SecondaryButton services={t.services}>Three</SecondaryButton>
                </ButtonGroup>);
    });
    example("with two buttons", () => {
        return (<ButtonGroup>
                    <SecondaryButton services={t.services}>Action one</SecondaryButton>
                    <SecondaryButton services={t.services}>Action two</SecondaryButton>
                </ButtonGroup>);
    });
    example("with extra DOM surrounding a button", () => {
        return (<ButtonGroup>
                    <SecondaryButton services={t.services}>Action one</SecondaryButton>
                    {injectedClass => (<div>
                            <SecondaryButton services={t.services} className={injectedClass}>
                                Action two
                            </SecondaryButton>
                        </div>)}
                    <SecondaryButton services={t.services}>Action three</SecondaryButton>
                </ButtonGroup>);
    });
    example("with text and icon", () => {
        return (<ButtonGroup>
                    <SecondaryButton size="medium" services={t.services}>
                        Action one
                    </SecondaryButton>
                    {injectedClass => (<TooltipAnchor services={t.services} layer={<Tooltip services={t.services}>Action two</Tooltip>} delayShowMs={SHORT_SHOW_DELAY_MS} type="label">
                            <SecondaryButton size="medium" className={cx("ButtonGroupExamples-iconButton", injectedClass)} icon={<ChevronDownMiniIcon />} services={t.services}>
                                Action two
                            </SecondaryButton>
                        </TooltipAnchor>)}
                </ButtonGroup>);
    });
    example("with primary and dropdown button", () => {
        return (<ButtonGroup>
                    <PrimaryButton size="medium" services={t.services}>
                        Action one
                    </PrimaryButton>
                    {injectedClass => (<TooltipAnchor services={t.services} layer={<Tooltip services={t.services}>Action two</Tooltip>}>
                            <PrimaryButton size="medium" className={cx("ButtonGroupExamples-iconButton", injectedClass)} icon={<ChevronDownMiniIcon />} services={t.services}>
                                {null}
                            </PrimaryButton>
                        </TooltipAnchor>)}
                </ButtonGroup>);
    });
    example("with disabled primary and dropdown button", () => {
        return (<ButtonGroup>
                    <PrimaryButton size="medium" services={t.services} isDisabled>
                        Action one
                    </PrimaryButton>
                    {injectedClass => (<TooltipAnchor services={t.services} layer={<Tooltip services={t.services}>Action two</Tooltip>}>
                            <PrimaryButton size="medium" className={cx("ButtonGroupExamples-iconButton", injectedClass)} icon={<ChevronDownMiniIcon />} services={t.services} isDisabled>
                                {null}
                            </PrimaryButton>
                        </TooltipAnchor>)}
                </ButtonGroup>);
    });
    example("with subtle toggle buttons", () => {
        const [isOneToggled, toggleOne] = React.useState(true);
        const [isTwoToggled, toggleTwo] = React.useState(true);
        const [isThreeToggled, toggleThree] = React.useState(true);
        return (<ButtonGroup>
                    <SubtleToggleButton isPressed={isOneToggled} onClick={() => toggleOne(!isOneToggled)} size="medium" services={t.services}>
                        Action one
                    </SubtleToggleButton>
                    <SubtleToggleButton isPressed={isTwoToggled} onClick={() => toggleTwo(!isTwoToggled)} size="medium" services={t.services}>
                        Action two
                    </SubtleToggleButton>
                    <SubtleToggleButton isPressed={isThreeToggled} onClick={() => toggleThree(!isThreeToggled)} size="medium" services={t.services}>
                        Action three
                    </SubtleToggleButton>
                </ButtonGroup>);
    });
    example("with subtle text and icon buttons", () => {
        const buttonRef = React.useRef<HTMLDivElement>(null);
        return (<ButtonGroup>
                    <SubtleButton onClick={Functions.noop} size="medium" services={t.services}>
                        Main action
                    </SubtleButton>
                    {injectedClass => (<MenuAnchor renderButton={buttonProps => (<SubtleIconButton size="medium" aria-label="More options" icon={<ChevronDownMiniIcon />} services={t.services} ref={buttonRef} className={injectedClass} {...buttonProps}/>)} renderMenu={menuProps => (<Menu services={t.services} {...menuProps}>
                                    <MenuItem onItemSelect={Functions.noop} services={t.services} parentFileName="button_group_examples.tsx">
                                        Action 2
                                    </MenuItem>
                                    <MenuItem onItemSelect={Functions.noop} services={t.services} parentFileName="button_group_examples.tsx">
                                        Action 3
                                    </MenuItem>
                                </Menu>)} services={t.services}/>)}
                </ButtonGroup>);
    });
});
