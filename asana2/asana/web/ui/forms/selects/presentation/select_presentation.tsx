import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Base } from "asana/web/ui/base/base";
import { Scrollable } from "asana/web/ui/scrollable/scrollable";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface SelectPresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    services: UiServiceSet;
    children?: React.ReactNode;
}
export const SelectPresentation: React.ForwardRefComponent<HTMLDivElement, SelectPresentationProps> = React.forwardRef<HTMLDivElement, SelectPresentationProps>(({ className, children, services, ...domProps }, ref) => {
    return (<Base as="div" className={withHighlightSol(cx("SelectPresentation", className), {
            type: "buildingBlock",
        })} ref={ref} {...domProps}>
                <Scrollable className="SelectPresentation-scrollable" services={services}>
                    {children}
                </Scrollable>
            </Base>);
});
SelectPresentation.displayName = "SelectPresentation";
