import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { type DialogState, useDialogState, type DialogStateOptions, } from "asana/web/ui/dialog/state/dialog_state";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import React from "react";
export type DrawerState = DialogState & {
    headingId: string;
    disableHeadingAutoFocus: boolean;
    disableTriggerAutoFocus: boolean;
    applicationSurfaceIds: string[] | null;
};
export interface DrawerStateOptions extends Pick<DialogStateOptions, "onClose" | "onOpen" | "animated"> {
    isOpen?: DialogStateOptions["open"];
    headingId?: DrawerState["headingId"];
    disableHeadingAutoFocus?: boolean;
    disableTriggerAutoFocus?: boolean;
    applicationSurfaceIds: string[] | null;
    services: UiServiceSet;
}
export const useDrawerState = ({ isOpen, services, headingId: headingIdProp, disableHeadingAutoFocus = false, disableTriggerAutoFocus = false, applicationSurfaceIds, ...dialogStateOptions }: DrawerStateOptions): DrawerState => {
    const defaultHeadingId = useUniqueId();
    const headingId = headingIdProp ?? defaultHeadingId;
    const dialogState = useDialogState({
        open: isOpen,
        ...dialogStateOptions,
    });
    return React.useMemo(() => ({
        ...dialogState,
        headingId,
        disableHeadingAutoFocus,
        disableTriggerAutoFocus,
        applicationSurfaceIds,
    }), [
        dialogState,
        headingId,
        disableHeadingAutoFocus,
        disableTriggerAutoFocus,
        applicationSurfaceIds,
    ]);
};
