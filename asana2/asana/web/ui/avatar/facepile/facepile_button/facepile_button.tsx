import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import * as FacepileConstants from "asana/web/ui/avatar/facepile/constants/facepile_constants";
import { ButtonBase, type ButtonBaseProps } from "asana/web/ui/buttons/base/button_base";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export { Size } from "asana/web/ui/avatar/facepile/constants/facepile_constants";
export interface FacepileButtonChildProps {
    className?: string;
    size?: FacepileConstants.Size;
}
export interface FacepileButtonProps extends ButtonBaseProps {
    className?: string;
    child: React.ReactElement<FacepileButtonChildProps>;
    "aria-label": NonNullable<ButtonBaseProps["aria-label"]>;
    services: UiServiceSet;
}
export const FacepileButton: React.ForwardRefComponent<ButtonElement, FacepileButtonProps> = pureComponent(React.forwardRef<ButtonElement, FacepileButtonProps>(({ child, className, services, ...buttonBaseProps }, ref) => {
    const size = child.props.size ?? FacepileConstants.Size.Medium;
    return (<ButtonBase className={withHighlightSol(cx("FacepileButton", `FacepileButton--size${FacepileConstants.Size[size]}`, className))} {...buttonBaseProps} services={services} ref={ref}>
                        {React.cloneElement(child, {
            className: cx("FacepileButton-facepile", child.props.className),
        })}
                    </ButtonBase>);
}));
FacepileButton.displayName = "FacepileButton";
