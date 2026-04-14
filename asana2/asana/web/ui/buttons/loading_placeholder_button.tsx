import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import type { ThemeableButtonSize } from "asana/web/ui/buttons/presentation/themeable_button";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface LoadingPlaceholderButtonProps {
    className?: string;
    label?: React.ReactNode;
    size?: ThemeableButtonSize;
    services: UiServiceSet;
}
export const LoadingPlaceholderButton: React.ForwardRefComponent<ButtonElement, LoadingPlaceholderButtonProps> = pureComponent(React.forwardRef<ButtonElement, LoadingPlaceholderButtonProps>(({ className, label, size = "large", services }, ref) => {
    return (<div className={withHighlightSol(cx("LoadingPlaceholderButton", `LoadingPlaceholderButton--${size}`, className))} ref={ref}>
                    {label ? label : services.localization.tx("Loading... [verb]")}
                </div>);
}));
LoadingPlaceholderButton.displayName = "LoadingPlaceholderButton";
