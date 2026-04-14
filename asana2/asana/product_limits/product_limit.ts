import type { Type } from "asana/data_model/generated/object_hierarchy_model";
import type { ProductFeature } from "tools/entities/code/typescript/entities";
export interface ProductLimitInternal<T extends Type | null = Type | null> {
    readonly name: string;
    readonly limit: number;
    readonly perObjectType: T;
    readonly productFeature: ProductFeature;
    readonly isVariant?: boolean;
}
export type ProductLimit<T extends Type | null = Type | null> = Omit<ProductLimitInternal<T>, "limit">;
export function getLimitInternal(productLimit: ProductLimit): number {
    return (productLimit as ProductLimitInternal).limit;
}
