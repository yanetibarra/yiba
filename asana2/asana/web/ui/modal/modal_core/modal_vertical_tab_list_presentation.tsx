import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ModalPanel } from "asana/web/ui/modal/modal_core/modal_panel";
import { Scrollable } from "asana/web/ui/scrollable/scrollable";
import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface ModalVerticalTabListPresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    services: UiServiceSet;
}
export const ModalVerticalTabListPresentation: React.ForwardRefComponent<HTMLDivElement, React.PropsWithChildren<ModalVerticalTabListPresentationProps>> = React.forwardRef<HTMLDivElement, ModalVerticalTabListPresentationProps>(({ className, children, services, ...domProps }, ref) => {
    return (<ModalPanel className={withHighlightSol(cx("ModalVerticalTabListPresentation", className))} services={services}>
                <Scrollable className="ModalVerticalTabListPresentation-scrollable" services={services}>
                    <VStack ref={ref} {...domProps}>
                        {children}
                    </VStack>
                </Scrollable>
            </ModalPanel>);
});
ModalVerticalTabListPresentation.displayName = "ModalVerticalTabListPresentation";
