import { PageHeaderThemeablePresentation, type PageHeaderThemeablePresentationProps, } from "asana/web/ui/page_headers/container/presentation/page_header_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface PageHeaderWithoutBorderProps extends PageHeaderThemeablePresentationProps {
}
export const PageHeaderWithoutBorder: React.FC<PageHeaderWithoutBorderProps> = pureComponent(({ breadcrumbs, avatar, title, titleActions, actionsButtons, navigation, className, services, }) => {
    return (<PageHeaderThemeablePresentation className={withHighlightSol(cx(className, "PageHeaderWithoutBorder"), {
            type: "core",
        })} breadcrumbs={breadcrumbs} avatar={avatar} title={title} titleActions={titleActions} actionsButtons={actionsButtons} navigation={navigation} services={services}/>);
});
PageHeaderWithoutBorder.displayName = "PageHeaderWithoutBorder";
