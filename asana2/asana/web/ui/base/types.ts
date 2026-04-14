import type * as React from "react";
export type TypesAnyObject = Record<keyof any, any>;
export type TypesRenderProp<P = TypesAnyObject> = (props: P) => React.ReactNode;
export type TypesAs<P = any> = React.ElementType<P>;
export type TypesWrapElement = (element: React.ReactElement) => React.ReactElement;
export type TypesChildren<T = any> = React.ReactNode | TypesRenderProp<React.HTMLAttributes<T> & React.RefAttributes<T>>;
export type TypesOptions<T extends TypesAs = any> = {
    as?: T;
};
export type TypesHTMLProps<O extends TypesOptions> = {
    wrapElement?: TypesWrapElement;
    children?: TypesChildren;
    [index: `data-${string}`]: unknown;
} & Omit<React.ComponentPropsWithRef<NonNullable<O["as"]>>, keyof O | "children">;
export type TypesProps<O extends TypesOptions> = O & TypesHTMLProps<O>;
export type Types<O extends TypesOptions> = {
    <T extends TypesAs>(props: Omit<O, "as"> & Omit<TypesHTMLProps<TypesOptions<T>>, keyof O> & Required<TypesOptions<T>>): JSX.Element | null;
    (props: TypesProps<O>): JSX.Element | null;
    displayName?: string;
};
export type TypesHook<O extends TypesOptions> = {
    <T extends TypesAs = NonNullable<O["as"]>>(props?: Omit<O, "as"> & Omit<TypesHTMLProps<TypesOptions<T>>, keyof O> & TypesOptions<T>): TypesHTMLProps<TypesOptions<T>>;
    displayName?: string;
};
