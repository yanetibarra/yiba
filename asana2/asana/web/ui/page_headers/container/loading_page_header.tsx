import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { PageHeaderThemeablePresentation } from "asana/web/ui/page_headers/container/presentation/page_header_themeable_presentation";
import { HStack } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface LoadingPageHeaderProps {
    services: UiServiceSet;
    className?: string;
    style?: "boxShadow" | "border" | "none";
    title: boolean;
    breadcrumbs?: boolean;
    avatar?: boolean;
    titleActions?: boolean;
    actionsButtons?: boolean;
    navigation?: boolean;
}
export const LoadingPageHeader: React.FC<LoadingPageHeaderProps> = pureComponent(({ breadcrumbs = false, avatar = true, title = true, titleActions = true, actionsButtons = true, navigation = true, className, services, style = "border", }) => {
    return (<PageHeaderThemeablePresentation className={withHighlightSol(cx(className, "LoadingPageHeader", `LoadingPageHeader--${style}`), { type: "core" })} breadcrumbs={breadcrumbs ? (<div className="LoadingPageHeader-shimmer LoadingPageHeader-breadcrumbs"/>) : undefined} avatar={avatar ? (<div className="LoadingPageHeader-shimmer LoadingPageHeader-avatar"/>) : undefined} title={title ? (<div className="LoadingPageHeader-shimmer LoadingPageHeader-title"/>) : undefined} titleActions={titleActions ? (<div className="LoadingPageHeader-shimmer LoadingPageHeader-titleActions"/>) : undefined} actionsButtons={actionsButtons ? (<div className="LoadingPageHeader-shimmer LoadingPageHeader-actionsButtons"/>) : undefined} navigation={navigation ? (<HStack gap="spacing-8">
                            <div className="LoadingPageHeader-shimmer LoadingPageHeader-navigationTab"/>
                            <div className="LoadingPageHeader-shimmer LoadingPageHeader-navigationTab"/>
                            <div className="LoadingPageHeader-shimmer LoadingPageHeader-navigationTab"/>
                            <div className="LoadingPageHeader-shimmer LoadingPageHeader-navigationTab"/>
                            <div className="LoadingPageHeader-shimmer LoadingPageHeader-navigationTab"/>
                        </HStack>) : undefined} services={services}/>);
});
LoadingPageHeader.displayName = "LoadingPageHeader";
