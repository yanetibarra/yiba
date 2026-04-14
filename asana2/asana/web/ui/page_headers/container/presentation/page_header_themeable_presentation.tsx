import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useBreakpointValue } from "asana/web/ui/breakpoint/use_breakpoint_value";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface PageHeaderThemeablePresentationProps {
    services: UiServiceSet;
    title: React.ReactNode;
    breadcrumbs?: React.ReactNode;
    avatar?: React.ReactNode;
    titleActions?: React.ReactNode;
    actionsButtons?: React.ReactNode;
    navigation?: React.ReactNode;
    className?: string;
}
export const PageHeaderThemeablePresentation: React.FC<PageHeaderThemeablePresentationProps> = pureComponent(({ breadcrumbs, avatar, title, titleActions, actionsButtons, navigation, className, services, }) => {
    const isMobile = useBreakpointValue({
        mobile: true,
        tablet: false,
        desktop: false,
    });
    const avatarAndTitle = (<HStack className="PageHeaderThemeablePresentation-avatarAndTitle" gap="spacing-12" align="center">
                    {avatar ? <div>{avatar}</div> : null}
                    <HStack className="PageHeaderThemeablePresentation-titleGroup" gap="spacing-4" align="center">
                        <div className="PageHeaderThemeablePresentation-title">{title}</div>
                        {titleActions}
                    </HStack>
                </HStack>);
    const onlyTitle = !navigation && !breadcrumbs;
    return (<VStack className={withHighlightSol(cx(className, "PageHeaderThemeablePresentation", {
            "PageHeaderThemeablePresentation--withNavigation": !!navigation,
            "PageHeaderThemeablePresentation--withBreadcrumbs": !!breadcrumbs,
            "PageHeaderThemeablePresentation--withActionsButtons": !!actionsButtons,
        }), { type: "buildingBlock" })} justify={!isMobile && onlyTitle ? "center" : "space-between"}>
                    
                    {breadcrumbs && !isMobile ? (<HStack className="PageHeaderThemeablePresentation-breadcrumbsContainer" gap="spacing-24" justify="space-between" align="center">
                            <div className="PageHeaderThemeablePresentation-breadcrumbs">
                                {breadcrumbs}
                            </div>
                            {actionsButtons ? <div>{actionsButtons}</div> : null}
                        </HStack>) : null}
                    
                    {isMobile ? (<VStack gap="spacing-8">
                            {avatarAndTitle}
                            {actionsButtons ? <div>{actionsButtons}</div> : null}
                        </VStack>) : (<HStack gap="spacing-24" align="center" justify="space-between">
                            {avatarAndTitle}
                            
                            {!breadcrumbs && actionsButtons ? <div>{actionsButtons}</div> : null}
                        </HStack>)}
                    {navigation ? (<div className="PageHeaderThemeablePresentation-navigation">
                            {navigation}
                        </div>) : null}
                </VStack>);
});
PageHeaderThemeablePresentation.displayName = "PageHeaderThemeablePresentation";
