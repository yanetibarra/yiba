import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { LabelPresentation } from "asana/web/ui/forms/label/label_presentation";
import { MenuHeaderStructure } from "asana/web/ui/menus/presentation/menu_header_structure";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export interface MenuHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    services: UiServiceSet;
    id: string;
    label: string;
}
export const MenuHeader: React.FC<MenuHeaderProps> = ({ className, id, label, services, ...domProps }) => {
    return (<MenuHeaderStructure className={withHighlightSol(className, { type: "core" })} id={id} {...domProps}>
            <LabelPresentation as="span" overflow="truncate">
                {label}
            </LabelPresentation>
        </MenuHeaderStructure>);
};
MenuHeader.displayName = "MenuHeader";
