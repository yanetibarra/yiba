import { useSolPlaygroundTuningContext } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { PageHeaderThemeablePresentation, type PageHeaderThemeablePresentationProps, } from "asana/web/ui/page_headers/container/presentation/page_header_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface PageHeaderProps extends PageHeaderThemeablePresentationProps {
    style?: "boxShadow" | "border";
}
export const PageHeader: React.FC<PageHeaderProps> = pureComponent(({ breadcrumbs, avatar, title, titleActions, actionsButtons, navigation, className, services, style = "border", }) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    return (<PageHeaderThemeablePresentation className={withHighlightSol(cx({
            "PageHeader--withPlaygroundDeclutterBorder": solPlaygroundTuningContext?.declutterBorders,
        }, className, "PageHeader", `PageHeader--${style}`), {
            type: "core",
        })} breadcrumbs={breadcrumbs} avatar={avatar} title={title} titleActions={titleActions} actionsButtons={actionsButtons} navigation={navigation} services={services}/>);
});
PageHeader.displayName = "PageHeader";
