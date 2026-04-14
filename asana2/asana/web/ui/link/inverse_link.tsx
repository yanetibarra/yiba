import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useLinkBase } from "asana/web/ui/link/link_base";
import { LinkInversePresentation } from "asana/web/ui/link/presentation/link_inverse_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface InverseLinkProps extends React.HTMLAttributes<HTMLAnchorElement> {
    services: UiServiceSet;
    className?: string;
    children?: React.ReactNode;
    href: string;
    openInNewWindow?: boolean;
    alwaysUnderline?: boolean;
}
export const InverseLink: React.ForwardRefComponent<HTMLAnchorElement, InverseLinkProps> = pureComponent(React.forwardRef<HTMLAnchorElement, InverseLinkProps>(({ className, alwaysUnderline, services, children, ...domProps }, ref) => {
    const linkBase = useLinkBase({
        ...domProps,
        as: "a",
        ref,
        services,
    });
    return (<LinkInversePresentation {...linkBase} className={withHighlightSol(cx(className, "InverseLink"))} sentiment="default" alwaysUnderline={alwaysUnderline}>
                        {children}
                    </LinkInversePresentation>);
}));
InverseLink.displayName = "InverseLink";
