import { Base } from "asana/web/ui/base/base";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesOptions, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type LinkThemeablePresentationElementName = "span" | "div" | "a";
export type LinkThemeablePresentationOptions<T extends LinkThemeablePresentationElementName = "span"> = TypesOptions<T> & {
    className?: string;
    children?: React.ReactNode;
    alwaysUnderline?: boolean;
};
export type LinkThemeablePresentationProps<T extends LinkThemeablePresentationElementName = "span"> = TypesProps<LinkThemeablePresentationOptions<T>>;
export const LinkThemeablePresentation: Types<LinkThemeablePresentationOptions> = pureComponent(createComponent<LinkThemeablePresentationOptions>(({ className, alwaysUnderline = true, children, as = "span", ...rest }) => {
    return (<Base {...rest} as={as} className={withHighlightSol(cx("LinkThemeablePresentation", { "LinkThemeablePresentation--alwaysUnderline": !!alwaysUnderline }, className), { type: "buildingBlock" })}>
                    {children}
                </Base>);
}));
LinkThemeablePresentation.displayName = "LinkThemeablePresentation";
