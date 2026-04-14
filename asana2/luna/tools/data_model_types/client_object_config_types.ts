export type GeneratedClientDbObjectConfig = {
    base_classes: readonly string[];
    properties: Record<string, GeneratedClientDbObjectProperty>;
    aliasToCanonical: Record<string, string>;
    canonicalToAliases: Record<string, readonly string[]>;
    version: string;
    shard_type?: string;
};
export type GeneratedClientDbObjectProperty = GeneratedClientMaterializedObjectProperty | GeneratedClientAliasProperty;
export const isGeneratedClientMaterializedObjectProperty = (property: GeneratedClientDbObjectProperty): property is GeneratedClientMaterializedObjectProperty => {
    return property.kind !== "Alias";
};
type GeneratedClientMaterializedObjectProperty = {
    snake_case_name: string;
    name: string;
    allow_null?: boolean;
    default_value?: any;
    server_only: boolean;
    defined_in: string;
} & GeneratedClientDbObjectPropertySpecific;
export type GeneratedClientUnionConfig = {
    subtypes: readonly string[];
};
export type GeneratedClientComputedObjectConfig = {
    base_classes: readonly string[];
    properties?: Record<string, GeneratedClientComputedObjectProperty>;
    version: string;
};
export type GeneratedClientComputedObjectProperty = (ClientPrimitiveValuedBase | ClientObjectValuedBase | ClientArrayValuedBase) & {
    snake_case_name: string;
    name: string;
    allow_null?: boolean;
    default_value?: any;
    defined_in: string;
};
export type GeneratedClientObjectProperty = GeneratedClientDbObjectProperty | GeneratedClientComputedObjectProperty;
type GeneratedClientDbObjectPropertySpecific = ClientPrimitiveValuedBase | ClientObjectValuedBase | ClientListValuedBase | ClientArrayValuedBase;
export type GeneratedClientAliasProperty = {
    name: string;
    kind: KindAlias;
    type: string;
    allow_null?: boolean;
    default_value?: any;
    materialized_property: string;
    defined_in: string;
};
type ClientPrimitiveValuedBase = {
    type: PrimitiveValueType;
    kind: KindPrimitive;
};
type PrimitiveValueType = "String" | "Integer" | "Timestamp" | "Boolean" | "Float";
export type ClientObjectValuedBase = {
    type: string;
    kind: KindObject | KindUnion;
};
export type ClientListValuedBase = {
    kind: KindList;
    type: "List";
    element_type: string;
};
type ClientArrayValuedBase = {
    kind: KindArray;
    type: string;
};
type KindPrimitive = "Primitive";
type KindObject = "Object";
type KindList = "List";
type KindArray = "Array";
type KindUnion = "Union";
type KindAlias = "Alias";
