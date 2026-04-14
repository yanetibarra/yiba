import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { DrawerHeading } from "asana/web/ui/drawers/drawer_heading";
import { DrawerHeaderLayout } from "asana/web/ui/drawers/presentation/drawer_header_layout";
import { useDrawerStateContext } from "asana/web/ui/drawers/state/drawer_state_context";
import { CloseIcon } from "asana/web/ui/icons/close_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface DrawerHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
    title: string;
    services: UiServiceSet;
}
export const DrawerHeader: React.ForwardRefComponent<HTMLDivElement, DrawerHeaderProps> = pureComponent(React.forwardRef<HTMLDivElement, DrawerHeaderProps>((props, ref) => {
    const { title, services, className, ...domProps } = props;
    const state = useDrawerStateContext();
    const handleClickClose = React.useCallback(() => {
        state.hide();
    }, [state]);
    return (<DrawerHeaderLayout {...domProps} ref={ref} className={withHighlightSol(className, { type: "core" })} closeButton={<SubtleIconButton icon={<CloseIcon />} aria-label={services.localization.tx("Close [verb]")} onClick={handleClickClose} services={services}/>}>
                    <DrawerHeading state={state} services={services}>
                        {title}
                    </DrawerHeading>
                </DrawerHeaderLayout>);
}));
DrawerHeader.displayName = "DrawerHeader";
