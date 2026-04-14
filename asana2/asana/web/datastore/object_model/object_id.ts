import type { ObjectHierarchyModel, Type } from "asana/data_model/generated/object_hierarchy_model";
import type { ComputedObjectTypes } from "luna/tools/data_model_types/object_hierarchy_model";
import * as ObjectIdGeneric from "luna/tools/data_model_types/object_id_generic";
import type { IObjectId } from "luna/tools/data_model_types/object_model";
export { isObjectId } from "luna/tools/data_model_types/object_id_generic";
export type ObjectId<ObjType extends Type> = ObjectIdGeneric.T<ObjectHierarchyModel, ObjType>;
export type T<ObjType extends Type> = ObjectId<ObjType>;
export type Any = ObjectId<Type>;
export function create<ObjType extends Type>(type: ObjType, id: string): T<ObjType> {
    return ObjectIdGeneric.create<ObjectHierarchyModel, ObjType>(type, id);
}
export function equals(id1: IObjectId | null | undefined, id2: IObjectId | null | undefined): boolean {
    return ObjectIdGeneric.equals(id1, id2);
}
export function intersects(list1: IObjectId[], list2: IObjectId[]): boolean {
    return list1.some(a => list2.some(b => equals(a, b)));
}
export function createComputedObjectId<ObjType extends ComputedObjectTypes<ObjectHierarchyModel>>(type: ObjType, idElements: ObjectIdGeneric.LanguageAgnosticIdElement[]): ObjectId<ObjType> {
    return ObjectIdGeneric.createComputedObjectId<ObjectHierarchyModel, ObjType>(type, idElements);
}
export function objectIdListsAreEqual<ObjType extends Type>(list1: T<ObjType>[], list2: T<ObjType>[]): boolean {
    if (list1.length !== list2.length) {
        return false;
    }
    return list1.every((id1, index) => id1.equals(list2[index]));
}
