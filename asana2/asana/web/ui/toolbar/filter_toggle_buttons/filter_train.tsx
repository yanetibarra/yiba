import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useBreakpointValue } from "asana/web/ui/breakpoint/use_breakpoint_value";
import { ButtonGroup } from "asana/web/ui/buttons/button_group/button_group";
import { SubtleIconToggleButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_toggle_button";
import { ThemeableButton } from "asana/web/ui/buttons/presentation/themeable_button";
import { XMiniIcon } from "asana/web/ui/icons/mini_icons";
import { ConditionalTooltipAnchor } from "asana/web/ui/tooltip/conditional_tooltip_anchor/conditional_tooltip_anchor";
import { Tooltip } from "asana/web/ui/tooltip/tooltip";
import { cx } from "asana/web/ui/util/class_names";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import { forwardRef, useRef } from "react";
export interface FilterTrainProps extends React.HTMLAttributes<HTMLDivElement> {
    icon: React.ReactElement;
    children: string;
    isPressed: boolean;
    isDisabled?: boolean;
    onClick: React.MouseEventHandler<HTMLDivElement>;
    onClear: () => void;
    services: UiServiceSet;
    clearAriaLabel?: string;
}
export const FilterTrain: React.ForwardRefComponent<HTMLDivElement, FilterTrainProps> = forwardRef<HTMLDivElement, FilterTrainProps>(({ icon, children, isPressed, isDisabled, onClear, onClick, services, clearAriaLabel, ...domProps }, propsRef) => {
    const mainButtonRef = useRef<HTMLDivElement>(null);
    const isMobile = useBreakpointValue({
        mobile: true,
        tablet: false,
        desktop: false,
    });
    if (isMobile) {
        return (<SubtleIconToggleButton {...domProps} aria-label={children} ref={propsRef} icon={icon} isPressed={isPressed} isDisabled={isDisabled} services={services} size="medium" onClick={onClick}/>);
    }
    return (<ButtonGroup>
                <ThemeableButton {...domProps} className={cx({
            "FilterTrain-textButton--isPressed": isPressed,
            "FilterTrain-textButton--isNotPressed": !isPressed,
        }, "FilterTrain-textButton", domProps.className)} ref={mergeRefs([propsRef, mainButtonRef])} icon={icon} aria-pressed={isPressed} isDisabled={isDisabled} services={services} size="medium" onClick={onClick}>
                    {children}
                </ThemeableButton>
                {isPressed
            ? injectedClass => (<ConditionalTooltipAnchor services={services} isTooltipEnabled={!isDisabled} layer={<Tooltip services={services}>{clearAriaLabel}</Tooltip>}>
                              <ThemeableButton className={cx("FilterTrain-iconButton", injectedClass)} rightIcon={<XMiniIcon />} aria-pressed={isPressed} isDisabled={isDisabled} aria-label={clearAriaLabel} services={services} size="medium" onClick={() => {
                    onClear();
                    mainButtonRef.current?.focus();
                }}>
                                  {null}
                              </ThemeableButton>
                          </ConditionalTooltipAnchor>)
            : null}
            </ButtonGroup>);
});
FilterTrain.displayName = "FilterTrain";
