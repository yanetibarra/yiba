import type { GeneratedClientUnionConfig } from "luna/tools/data_model_types/client_object_config_types";
import type { AllObjectTypes, AllTypes, ConcreteSubtypes as ObjectModelSubtypes, Subtypes, ObjectHierarchyModel, ComputedObjectTypes, } from "luna/tools/data_model_types/object_hierarchy_model";
import type { IObjectId } from "luna/tools/data_model_types/object_model";
import { hash, digest } from "luna/web/tsutil/hash";
import * as Maybe from "luna/web/tsutil/maybe";
export type LanguageAgnosticIdElement = string | number | boolean | null | undefined | IObjectId | string[] | number[] | boolean[] | IObjectId[];
export function makeId(elements: LanguageAgnosticIdElement[]): string {
    return elements
        .map(element => {
        if (element instanceof ObjectId) {
            return element.id;
        }
        if (typeof element === "string") {
            return digest(element);
        }
        if (element === null || element === undefined) {
            return "null";
        }
        if (Array.isArray(element)) {
            return element.map(value => {
                if (value instanceof ObjectId) {
                    return value.id;
                }
                if (typeof value === "string") {
                    return digest(value);
                }
                return value;
            });
        }
        return element;
    })
        .join("|");
}
export class ObjectId<SubtypesT extends string> implements IObjectId {
    constructor(readonly type: SubtypesT, readonly id: string) { }
    get intId(): number {
        return parseInt(this.id, 10);
    }
    equals(other?: IObjectId | null): boolean {
        return equals(this, other);
    }
    hashCode(): number {
        return hash(this.id);
    }
}
export type T<M extends ObjectHierarchyModel, ObjType extends AllTypes<M>> = ObjectId<ObjectModelSubtypes<M, ObjType>>;
export type Any<M extends ObjectHierarchyModel> = ObjectId<AllTypes<M>>;
export function create<M extends ObjectHierarchyModel, ObjType extends AllTypes<M>>(type: ObjType, id: string): T<M, ObjType> {
    return new ObjectId<ObjectModelSubtypes<M, ObjType>>(type, id);
}
export function equals(id1?: IObjectId | null, id2?: IObjectId | null): boolean {
    if (Maybe.isNone(id1) && Maybe.isNone(id2)) {
        return true;
    }
    else if (Maybe.isNone(id1) || Maybe.isNone(id2)) {
        return false;
    }
    else {
        return id1.id === id2.id;
    }
}
type ObjectDef = {
    base_classes: readonly string[];
};
export function isSubtypeOf<M extends ObjectHierarchyModel, ObjType extends AllObjectTypes<M>>(allObjectDefinitions: Record<AllObjectTypes<M>, ObjectDef>, unionConfigs: Record<string, GeneratedClientUnionConfig>, expectedType: ObjType, actualType: AllObjectTypes<M>): actualType is Subtypes<M, ObjType> {
    if (expectedType === actualType || unionConfigs[expectedType]?.subtypes.includes(actualType)) {
        return true;
    }
    const objectDef = allObjectDefinitions[actualType];
    const baseClasses = objectDef.base_classes;
    return baseClasses.some(baseClass => isSubtypeOf(allObjectDefinitions, unionConfigs, expectedType, baseClass));
}
export function isObjectId<M extends ObjectHierarchyModel>(x: any): x is Any<M> {
    return x instanceof ObjectId;
}
export function isObjectTypeDomainSharded(type: string): boolean {
    return (((globalThis as any).__isObjectTypeDomainSharded as ((type: string) => boolean) | undefined)?.(type) ?? false);
}
export function createComputedObjectId<M extends ObjectHierarchyModel, ObjType extends ComputedObjectTypes<M>>(type: string, idElements: LanguageAgnosticIdElement[]): T<M, ObjType> {
    return create(type, `${type}/${makeId(idElements)}`);
}
