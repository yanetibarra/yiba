import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useLinkBase } from "asana/web/ui/link/link_base";
import { LinkPrimaryPresentation } from "asana/web/ui/link/presentation/link_primary_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface PrimaryLinkProps extends React.HTMLAttributes<HTMLAnchorElement> {
    services: UiServiceSet;
    className?: string;
    children?: React.ReactNode;
    href: string;
    openInNewWindow?: boolean;
    alwaysUnderline?: boolean;
}
export const PrimaryLink: React.ForwardRefComponent<HTMLAnchorElement, PrimaryLinkProps> = pureComponent(React.forwardRef<HTMLAnchorElement, PrimaryLinkProps>(({ className, alwaysUnderline, services, children, ...domProps }, ref) => {
    const linkBase = useLinkBase({
        ...domProps,
        as: "a",
        ref,
        services,
    });
    return (<LinkPrimaryPresentation {...linkBase} className={withHighlightSol(cx(className, "PrimaryLink"))} sentiment="selected" alwaysUnderline={alwaysUnderline}>
                        {children}
                    </LinkPrimaryPresentation>);
}));
PrimaryLink.displayName = "PrimaryLink";
