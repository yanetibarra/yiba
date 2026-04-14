import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useLinkBase } from "asana/web/ui/link/link_base";
import { LinkSecondaryPresentation } from "asana/web/ui/link/presentation/link_secondary_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface SecondaryLinkProps extends React.HTMLAttributes<HTMLAnchorElement> {
    services: UiServiceSet;
    className?: string;
    children?: React.ReactNode;
    href: string;
    openInNewWindow?: boolean;
    alwaysUnderline?: boolean;
}
export const SecondaryLink: React.ForwardRefComponent<HTMLAnchorElement, SecondaryLinkProps> = pureComponent(React.forwardRef<HTMLAnchorElement, SecondaryLinkProps>(({ className, alwaysUnderline, services, children, ...domProps }, ref) => {
    const linkBase = useLinkBase({
        ...domProps,
        as: "a",
        ref,
        services,
    });
    return (<LinkSecondaryPresentation {...linkBase} className={withHighlightSol(cx(className, "SecondaryLink"))} sentiment="default" alwaysUnderline={alwaysUnderline}>
                        {children}
                    </LinkSecondaryPresentation>);
}));
SecondaryLink.displayName = "SecondaryLink";
