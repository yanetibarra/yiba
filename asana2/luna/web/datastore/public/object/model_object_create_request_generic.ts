import type { ObjectHierarchyModel, AllObjectTypes, Subtypes, } from "luna/tools/data_model_types/object_hierarchy_model";
import type * as ObjectModel from "luna/tools/data_model_types/object_model";
import type { PropertyValue, TypeRecord, ScalarPropertyMap, } from "luna/tools/data_model_types/type_record";
export type T<M extends ObjectModel.ObjectModel, ObjType extends ObjectModel.AllObjectTypes<M>> = ModelObjectCreateRequest<Subtypes<M, ObjType>, ObjectModel.ScalarPropertyMap<M, ObjType>>;
export interface ModelObjectCreateRequest<SubtypesT extends string, PropertiesT extends Record<string, PropertyValue>> extends IModelObjectCreateRequest<SubtypesT> {
    readonly properties: PropertiesT;
}
export interface IModelObjectCreateRequest<SubtypesT extends string = string> {
    readonly type: SubtypesT;
    readonly properties: Record<string, PropertyValue>;
}
export function create<M extends ObjectModel.ObjectModel, ObjType extends AllObjectTypes<M>>(type: ObjType, properties: ObjectModel.ScalarPropertyMap<M, ObjType>): T<M, ObjType> {
    return { type, properties };
}
export type OverObjectRecord<M extends ObjectHierarchyModel, R extends TypeRecord<AllObjectTypes<M>>> = ModelObjectCreateRequest<Subtypes<M, R["modelTypeName"]>, ScalarPropertyMap<R>>;
export function createOverObjectRecord<M extends ObjectHierarchyModel, R extends TypeRecord<AllObjectTypes<M>>>(type: R["modelTypeName"], properties: ScalarPropertyMap<R>): OverObjectRecord<M, R> {
    return { type, properties };
}
