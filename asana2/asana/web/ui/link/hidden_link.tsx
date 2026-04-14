import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useLinkBase } from "asana/web/ui/link/link_base";
import { LinkHiddenPresentation } from "asana/web/ui/link/presentation/link_hidden_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface HiddenLinkProps extends React.HTMLAttributes<HTMLAnchorElement> {
    services: UiServiceSet;
    className?: string;
    children?: React.ReactNode;
    href: string;
    openInNewWindow?: boolean;
    alwaysUnderline?: boolean;
}
export const HiddenLink: React.ForwardRefComponent<HTMLAnchorElement, HiddenLinkProps> = pureComponent(React.forwardRef<HTMLAnchorElement, HiddenLinkProps>(({ className, services, children, ...domProps }, ref) => {
    const linkBase = useLinkBase({
        ...domProps,
        as: "a",
        ref,
        services,
    });
    return (<LinkHiddenPresentation {...linkBase} className={withHighlightSol(cx(className, "HiddenLink"))} sentiment="selected">
                        {children}
                    </LinkHiddenPresentation>);
}));
HiddenLink.displayName = "HiddenLink";
