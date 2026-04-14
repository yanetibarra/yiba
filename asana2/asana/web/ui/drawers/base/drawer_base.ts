import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesHook } from "asana/web/ui/base/types";
import { useDialogBase, type DialogBaseOptions } from "asana/web/ui/dialog/base/dialog_base";
import { DRAWER_BASE_ATTRIBUTE, DRAWER_TRIGGER_ATTRIBUTE, } from "asana/web/ui/drawers/constants/drawer_constants";
import type { DrawerState } from "asana/web/ui/drawers/state/drawer_state";
import * as DomHelpers from "asana/web/util/dom_helpers/dom_helpers";
import React from "react";
export interface DrawerBaseOptions<T extends TypesAs = "div"> extends Omit<DialogBaseOptions<T>, "state"> {
    ignoreClickOutside?: DialogBaseOptions<T>["ignoreClickOutside"];
    services: UiServiceSet;
    state: DrawerState;
}
export const useDrawerBase: TypesHook<DrawerBaseOptions> = createHook<DrawerBaseOptions>(({ services, state, ignoreClickOutside: ignoreClickOutsideProp, ...rest }) => {
    const { headingId, applicationSurfaceIds } = state;
    const ignoreNonPrimaryMousedown = services.experiments.enabled("dsys_right_click_outside_dialog");
    const ignoreClickOutside = React.useCallback((event: Event) => {
        if (ignoreNonPrimaryMousedown &&
            event instanceof MouseEvent &&
            event.button !== 0) {
            return true;
        }
        if (ignoreClickOutsideProp?.(event)) {
            return true;
        }
        if (!(event.target instanceof HTMLElement || event.target instanceof SVGElement)) {
            return false;
        }
        const targetEl = event.target as HTMLElement | SVGElement;
        if (targetEl.closest(`[${DRAWER_TRIGGER_ATTRIBUTE}]`) !== null) {
            return true;
        }
        const clickedOnMainPage = applicationSurfaceIds === null ||
            DomHelpers.findFirstAncestor(el => el.id !== null && applicationSurfaceIds.includes(el.id), targetEl, true) !== null;
        if (clickedOnMainPage) {
            return false;
        }
        return true;
    }, [ignoreNonPrimaryMousedown, ignoreClickOutsideProp, applicationSurfaceIds]);
    const dialogBase = useDialogBase({
        ...rest,
        "aria-labelledby": rest["aria-labelledby"] ?? headingId,
        [DRAWER_BASE_ATTRIBUTE]: true,
        services,
        isModal: false,
        state,
        ignoreClickOutside,
    });
    return dialogBase;
});
