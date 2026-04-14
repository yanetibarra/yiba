import type { TypesOptions, TypesHTMLProps, TypesProps, Types, TypesHook, } from "asana/web/ui/base/types";
import { hasOwn } from "asana/web/ui/util/has_own";
import React from "react";
export function createComponent<O extends TypesOptions>(render: (props: TypesProps<O>) => React.ReactElement): Types<O> {
    const Role = (props: TypesProps<O>, ref: React.Ref<any>) => render({ ref, ...props });
    return React.memo(React.forwardRef(Role)) as unknown as Types<O>;
}
export function createHook<O extends TypesOptions>(useProps: (props: TypesProps<O>) => TypesHTMLProps<O>): TypesHook<O> {
    const useRole = (props: TypesProps<O> = {} as TypesProps<O>) => {
        const htmlProps = useProps(props);
        const copy = {} as typeof htmlProps;
        for (const prop in htmlProps) {
            if (hasOwn(htmlProps, prop) && htmlProps[prop] !== undefined) {
                copy[prop as keyof typeof copy] = htmlProps[prop as keyof typeof htmlProps];
            }
        }
        return copy;
    };
    return useRole as TypesHook<O>;
}
