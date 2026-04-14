import type { ConcreteSubtypes, Type, Subtypes, } from "asana/data_model/generated/object_hierarchy_model";
import type { ProductLimit } from "asana/product_limits/product_limit";
import type * as ObjectId from "asana/web/datastore/object_model/object_id";
type ObjectIdAndTypeFromFragment<T extends Type> = {
    _escapeHatchCase?: never;
    modelObjectId: ObjectId.T<T>;
    modelTypeName: string;
};
type ObjectIdAndTypeFromRecord<T extends Type> = {
    _escapeHatchCase?: never;
    id: ObjectId.T<T>;
    typeName: string;
};
type ObjectIdAndTypeFromStateObject<T extends Type> = {
    _escapeHatchCase?: never;
    typeName(): ConcreteSubtypes<T>;
    luna2DbObjectId(): ObjectId.T<T>;
};
export const _ObjectNotAvailable: unique symbol = Symbol();
export const _ObjectNotAvailableWithType: unique symbol = Symbol();
export const _ObjectWithTypeAndId: unique symbol = Symbol();
type ObjectIdAndTypeNameFromObjectNotAvailable = {
    _escapeHatchCase: typeof _ObjectNotAvailable;
};
type ObjectIdAndTypeFromObjectNotAvailableWithType<T extends Type> = {
    _escapeHatchCase: typeof _ObjectNotAvailableWithType;
    objectType: T;
};
type ObjectIdAndTypeFromObjectWithTypeAndId<T extends Type> = {
    _escapeHatchCase: typeof _ObjectWithTypeAndId;
    objectType: T;
    objectId: number;
};
export type ObjectIdAndType<T extends Type> = ObjectIdAndTypeFromFragment<ConcreteSubtypes<T>> | ObjectIdAndTypeFromRecord<ConcreteSubtypes<T>> | ObjectIdAndTypeFromStateObject<ConcreteSubtypes<T>> | ObjectIdAndTypeNameFromObjectNotAvailable | ObjectIdAndTypeFromObjectNotAvailableWithType<Subtypes<T>> | ObjectIdAndTypeFromObjectWithTypeAndId<Subtypes<T>>;
export type CheckProductLimitEvent<T extends Type | null> = {
    location: string;
    subLocation?: string;
    viewMode?: string;
} & (null extends T ? {
    perObject?: never;
} : {
    perObject: ObjectIdAndType<Exclude<T, null>>;
});
export interface ProductLimitsService {
    isBelowLimit<T extends Type | null>(value: number, productLimit: ProductLimit<T>, logEvent: CheckProductLimitEvent<T>): boolean;
    isAboveLimit<T extends Type | null>(value: number, productLimit: ProductLimit<T>, logEvent: CheckProductLimitEvent<T>): boolean;
    isEqualToLimit<T extends Type | null>(value: number, productLimit: ProductLimit<T>, logEvent: CheckProductLimitEvent<T>): boolean;
    isBelowOrAtLimit<T extends Type | null>(value: number, productLimit: ProductLimit<T>, logEvent: CheckProductLimitEvent<T>): boolean;
    isAboveOrAtLimit<T extends Type | null>(value: number, productLimit: ProductLimit<T>, logEvent: CheckProductLimitEvent<T>): boolean;
    clipToLimit<T extends Type | null>(value: number, productLimit: ProductLimit<T>, logEvent: CheckProductLimitEvent<T>): number;
    getLimit<T extends Type | null>(productLimit: ProductLimit<T>): [
        logLimitChecked: (value: number, logEvent: CheckProductLimitEvent<T>) => void,
        limit: number
    ];
    objectNotAvailable(): ObjectIdAndType<any>;
    objectNotAvailableWithType<T extends Type>(objectType: T): ObjectIdAndType<T>;
    objectWithTypeAndId<T extends Type>(objectType: T, objectId: number | string | ObjectId.T<T>): ObjectIdAndType<T>;
}
export type { ProductLimitsService as default };
