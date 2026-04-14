import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Align, LayerAnchor, Side } from "asana/web/ui/layer_core/layer_anchor";
import { useMenuItemBase } from "asana/web/ui/menus/base/menu_item_base";
import { defaultMenuState } from "asana/web/ui/menus/composite_context_providers/menu_state";
import { useMenuStateProvider } from "asana/web/ui/menus/composite_context_providers/menu_state_provider";
import { SubmenuHoverAffordance } from "asana/web/ui/menus/menu_item/submenu_hover_affordance";
import { SubmenuItemPresentation, type SubmenuItemPresentationProps, } from "asana/web/ui/menus/presentation/submenu_item_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { DsysErrorBoundaryWarningOnly } from "asana/web/ui/util/error_boundary/dsys_error_boundary_warning_only";
import { getSearchableTermFromLabel } from "asana/web/ui/util/type_to_refine/type_to_refine_utils";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import { useOnValueChange } from "luna/web/react/use_on_value_change";
import React from "react";
export interface SubdialogMenuItemDialogProps {
    onHide: () => void;
    focusParent: () => void;
    ref: React.RefObject<HTMLDivElement>;
}
export interface SubdialogMenuItemProps extends SubmenuItemPresentationProps {
    className?: string;
    services: UiServiceSet;
    parentFileName?: string;
    leftIcon?: SubmenuItemPresentationProps["leftIcon"];
    description?: SubmenuItemPresentationProps["description"];
    renderSubdialog: (injectedProps: SubdialogMenuItemDialogProps) => React.ReactElement;
    onDialogOpen?: () => any;
    onItemSelect?: (event: React.UIEvent) => void;
    searchableTerm?: string;
    layerSide?: "left" | "right";
}
export const SubdialogMenuItem: React.FC<React.PropsWithChildren<SubdialogMenuItemProps>> = ({ className, onItemSelect, leftIcon, isDisabled, description, renderSubdialog, searchableTerm, services, children, onDialogOpen, id: idProp, parentFileName, layerSide = "right", ...otherProps }) => {
    const errorBoundariesEnabled = services.experiments.enabled("dsys_error_boundaries_menus_selects");
    const defaultId = useUniqueId();
    const id = idProp ?? defaultId;
    const ref = React.useRef<HTMLDivElement>(null);
    const dialogRef = React.useRef<HTMLDivElement>(null);
    const [isExpanded, setIsExpanded] = React.useState(false);
    const context = useMenuStateProvider();
    let boundaryError: Error | undefined;
    if (!context) {
        const errorMessage = `SubdialogMenuItem must be rendered within a MenuStateProvider (location: ${parentFileName ?? "not provided"})`;
        if (errorBoundariesEnabled) {
            boundaryError = new Error(errorMessage);
        }
        else {
            services.errorNotification.recordWarning(errorMessage, {
                subscriberTaskIds: ["1208662729911902"],
            });
        }
    }
    const state = context?.state ?? defaultMenuState();
    useOnValueChange(state.lastHoveredId, (prevValue, value) => {
        if (value !== id && prevValue === id) {
            setIsExpanded(false);
        }
    });
    useOnValueChange(isExpanded, (prevValue, value) => {
        if (value) {
            onDialogOpen?.();
        }
    });
    const menuItemProps = useMenuItemBase({
        ...otherProps,
        searchableTerm: searchableTerm ?? getSearchableTermFromLabel(children),
        onItemFound: state.setActiveId,
        state,
        id,
        "aria-expanded": isExpanded,
        "aria-haspopup": true,
        onClick: (event: React.MouseEvent<HTMLDivElement>) => {
            if (!event.defaultPrevented) {
                setIsExpanded(!isExpanded);
                onItemSelect?.(event);
                event.preventDefault();
            }
        },
        onMouseEnter: () => {
            setIsExpanded(true);
        },
        onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
            if (event.key === "ArrowRight" && !isExpanded) {
                setIsExpanded(true);
                event.preventDefault();
            }
        },
        ref,
        services,
    });
    return (<>
            <LayerAnchor isLayerVisible={isExpanded} layerAlign={Align.Start} layerSide={layerSide === "left" ? Side.Left : Side.Right} layerContents={renderSubdialog({
            onHide: () => {
                setIsExpanded(false);
                ref.current?.focus();
            },
            focusParent: () => {
            },
            ref: dialogRef,
        })} services={services} hidesOnMouseDownOutside onHide={() => { }} anchorRef={ref}>
                <SubmenuItemPresentation {...menuItemProps} isDisabled={isDisabled} description={description} leftIcon={leftIcon} className={withHighlightSol(className, { type: "core" })} services={services} onKeyDown={event => {
            if (event.key === "Tab" && isExpanded) {
                return;
            }
            menuItemProps.onKeyDown?.(event);
        }}>
                    {children}
                    {errorBoundariesEnabled ? (<DsysErrorBoundaryWarningOnly error={boundaryError} services={services} errorNotificationParams={{
                subscriberTaskIds: ["1208662729911902"],
            }}/>) : null}
                </SubmenuItemPresentation>
            </LayerAnchor>
            <SubmenuHoverAffordance isSubmenuExpanded={isExpanded} submenuRef={dialogRef} services={services}/>
        </>);
};
SubdialogMenuItem.displayName = "SubdialogMenuItem";
