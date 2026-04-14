import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useLinkBase } from "asana/web/ui/link/link_base";
import { LinkPrimaryPresentation } from "asana/web/ui/link/presentation/link_primary_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface UpsellLinkProps extends React.HTMLAttributes<HTMLAnchorElement> {
    services: UiServiceSet;
    className?: string;
    children?: React.ReactNode;
    href: string;
    openInNewWindow?: boolean;
}
export const UpsellLink: React.ForwardRefComponent<HTMLAnchorElement, UpsellLinkProps> = React.forwardRef<HTMLAnchorElement, UpsellLinkProps>(({ className, children, services, ...domProps }, ref) => {
    const linkBase = useLinkBase({
        ...domProps,
        as: "a",
        ref,
        services,
    });
    return (<LinkPrimaryPresentation {...linkBase} className={withHighlightSol(cx(className, "UpsellLink"))} sentiment="upsell" alwaysUnderline>
                    {children}
                </LinkPrimaryPresentation>);
});
UpsellLink.displayName = "UpsellLink";
