import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { LunaUiEvent } from "asana/web/services/logging/logging_service";
import { useFocusReturnItem } from "asana/web/ui/a11y/focus_return/focus_return_item";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesOptions, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
import { useFocusableContext } from "asana/web/ui/focusable_context/focusable_context";
import { isSafeExternalLink } from "asana/web/ui/link/helpers/link_helpers";
import cx from "asana/web/ui/util/class_names";
import { mergeProps } from "asana/web/ui/util/merge_props";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import React from "react";
const INVALID_HREF_TASK_ID = "1174995700765673";
export type LinkElementName = "a";
export interface LinkBaseOptions extends TypesOptions<LinkElementName> {
    className?: string;
    children?: React.ReactNode;
    href: string;
    openInNewWindow?: boolean;
    services: UiServiceSet;
}
export type LinkBaseProps = Omit<TypesProps<LinkBaseOptions>, "rel" | "target">;
export const LinkBase: Types<LinkBaseOptions> = createComponent<LinkBaseOptions>(({ className, ...props }) => {
    const htmlProps = useLinkBase(props);
    return <Base {...htmlProps} className={cx(className, "LinkBase")} as="a"/>;
});
LinkBase.displayName = "LinkBase";
export const useLinkBase: TypesHook<LinkBaseOptions> = createHook<LinkBaseOptions>(({ services, onClick: onClickProp, openInNewWindow, href, ref, ...props }) => {
    const focusableContext = useFocusableContext();
    const { ref: focusReturnItemRef, ...focusReturnItemDomProps } = useFocusReturnItem() || {};
    if (!isSafeExternalLink(href) && !href.startsWith("/-/")) {
        services.errorNotification.recordWarning("Attempting to render unsafe link", {
            subscriberTaskIds: [INVALID_HREF_TASK_ID],
            extraMessages: [href],
            allowMultiple: true,
        });
        return {};
    }
    const onClick = (event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        if (services.browserHost.isDesktop()) {
            const isMac = services.browserHost.isMac();
            const isCmdOrCtrlClick = isMac ? event.metaKey : event.ctrlKey;
            if (isCmdOrCtrlClick || event.shiftKey) {
                const subAction = isCmdOrCtrlClick
                    ? isMac
                        ? "NoOpCmdClick"
                        : "NoOpCtrlClick"
                    : "NoOpShiftClick";
                services.logger.buildAndLogUserActionEvent({
                    ...new LunaUiEvent(),
                    action: "LinkEngaged",
                    subAction,
                    location: "KeyboardShortcutManager",
                    appName: "desktop",
                });
            }
        }
        if (onClickProp) {
            onClickProp(event);
        }
    };
    const ownAttr: React.AnchorHTMLAttributes<HTMLAnchorElement> = {
        ...(!!openInNewWindow && {
            target: "_blank",
            rel: "noreferrer noopener",
        }),
        onClick,
        href,
    };
    const attr = {
        ...mergeProps(focusableContext?.domProps ?? {}, focusReturnItemDomProps ?? {}, props, ownAttr),
        ref: mergeRefs([focusableContext?.focusableRef, focusReturnItemRef, ref]),
    };
    return attr;
});
