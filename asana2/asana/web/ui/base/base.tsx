import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesOptions, TypesProps } from "asana/web/ui/base/types";
import React from "react";
const defaultElement = "div" as const;
type DefaultElement = typeof defaultElement;
export const Base: Types<BaseOptions<"div">> = createComponent<BaseOptions>(({ as, children, ref, wrapElement, ...props }) => {
    const Element = as ?? defaultElement;
    const element = (<Element ref={ref} {...props}>
                {children as React.ReactNode}
            </Element>);
    return wrapElement?.(element) ?? element;
});
Base.displayName = "Base";
export type BaseOptions<T extends TypesAs = DefaultElement> = TypesOptions<T>;
export type BaseProps<T extends TypesAs = DefaultElement> = TypesProps<BaseOptions<T>>;
