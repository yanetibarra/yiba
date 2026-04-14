export type ObjectHierarchyModel = {
    Types: Record<string, {
        subtypes: string;
        supertypes: string;
        concreteSubtypes: string;
        registryName?: string;
    }>;
    DbObjectKeys: string;
    ComputedObjectKeys?: string;
    UnionKeys?: string;
};
export type Types<M extends ObjectHierarchyModel> = M["Types"];
export type DbObjectTypes<M extends ObjectHierarchyModel> = M["DbObjectKeys"] & AllTypes<M>;
export type ComputedObjectTypes<M extends ObjectHierarchyModel> = M["ComputedObjectKeys"] & AllTypes<M>;
export type UnionTypes<M extends ObjectHierarchyModel> = M["UnionKeys"] & AllTypes<M>;
export type AllObjectTypes<M extends ObjectHierarchyModel> = DbObjectTypes<M> | ComputedObjectTypes<M>;
export type AllTypes<M extends ObjectHierarchyModel> = keyof Types<M> & string;
export type Supertypes<ModelT extends ObjectHierarchyModel, TypeT extends AllObjectTypes<ModelT>> = ModelT["Types"][TypeT]["supertypes"];
export type Subtypes<ModelT extends ObjectHierarchyModel, TypeT extends keyof ModelT["Types"]> = ModelT["Types"][TypeT]["subtypes"];
export type ConcreteSubtypes<ModelT extends ObjectHierarchyModel, TypeT extends keyof ModelT["Types"]> = ModelT["Types"][TypeT]["concreteSubtypes"];
export type RegistryName<ModelT extends ObjectHierarchyModel, TypeT extends keyof ModelT["Types"]> = ModelT["Types"][TypeT]["registryName"];
