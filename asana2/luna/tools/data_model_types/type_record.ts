export type TypeRecord<ModelTypeName extends string = string> = {
    modelTypeName: ModelTypeName;
    scalarProperties: Record<string, PropertyValue>;
    aliasScalarProperties: string;
    listProperties: Record<string, string>;
    aliasListProperties: string;
    clientResolverProperties: ClientResolverProperties;
    serverComputedValueProperties: ScvProperties;
};
export interface IObjectId {
    readonly type: string;
    readonly id: string;
    get intId(): number;
    equals(otherId: IObjectId | null): boolean;
    hashCode(): number;
}
export type DbObjectPropertyValue = boolean | number | string | IObjectId | null;
export type ComputedObjectPropertyValue = boolean | number | string | IObjectId | IObjectId[] | null;
export type PropertyValue = DbObjectPropertyValue | ComputedObjectPropertyValue;
export type ScvReturnType = null | boolean | number | string | IObjectId | IObjectId[];
export type MapScvTypeToInternalDatastore<T extends ScvReturnType> = T extends IObjectId | null ? string | null : T extends IObjectId ? string : T extends IObjectId[] ? string[] : T;
export type ScvProperties = Record<string, {
    valueType: ScvReturnType;
    hasParam: boolean;
}>;
export type ClientResolverReturnType = null | boolean | number | string | IObjectId | boolean[] | number[] | string[] | IObjectId[];
export type ClientResolverProperties = Record<string, {
    valueType: ClientResolverReturnType;
    hasParam: boolean;
}>;
export type ScalarPropertyName<R extends TypeRecord> = keyof R["scalarProperties"] & string;
export type ScalarPropertyType<R extends TypeRecord, PropertyName extends ScalarPropertyName<R>> = R["scalarProperties"][PropertyName];
export type ScalarPropertyMap<R extends TypeRecord> = R["scalarProperties"];
export type ScalarPropertiesOfType<R extends TypeRecord, T> = {
    [PropertyName in ScalarPropertyName<R>]: ScalarPropertyType<R, PropertyName> extends T ? PropertyName : never;
}[ScalarPropertyName<R>];
export type ListPropertyName<R extends TypeRecord> = keyof R["listProperties"] & string;
export type ListElementType<R extends TypeRecord, PropertyName extends ListPropertyName<R>> = R["listProperties"][PropertyName];
export type ClientResolverPropertyName<R extends TypeRecord> = keyof R["clientResolverProperties"] & string;
export type ClientResolverParameters = Record<string, any>;
export type ClientResolverPropertyType<R extends TypeRecord, PropertyName extends ClientResolverPropertyName<R>> = R["clientResolverProperties"][PropertyName]["valueType"];
export type ParameterizedClientResolverNames<R extends TypeRecord> = KeysThatDontMapToNever<FilterToParameterized<R["clientResolverProperties"]>>;
export type NonParameterizedClientResolverNames<R extends TypeRecord> = KeysThatDontMapToNever<FilterToNonParameterized<R["clientResolverProperties"]>>;
export type ScvPropertyName<R extends TypeRecord> = keyof R["serverComputedValueProperties"] & string;
export type ScvParameters = Record<string, any>;
export type ScvPropertyType<R extends TypeRecord, PropertyName extends ScvPropertyName<R>> = R["serverComputedValueProperties"][PropertyName]["valueType"];
export type ArrayScvNames<R extends TypeRecord> = KeysThatDontMapToNever<FilterToArrayValues<R["serverComputedValueProperties"]>>;
export type ParameterizedScvNames<R extends TypeRecord> = KeysThatDontMapToNever<FilterToParameterized<R["serverComputedValueProperties"]>>;
export type NonParameterizedScvNames<R extends TypeRecord> = KeysThatDontMapToNever<FilterToNonParameterized<R["serverComputedValueProperties"]>>;
export type ScvParametersType<R extends TypeRecord, ScvName extends ScvPropertyName<R>> = R["serverComputedValueProperties"][ScvName]["hasParam"] extends true ? ScvParameters : null;
type FilterToArrayValues<S extends ScvProperties | ClientResolverProperties> = {
    [Name in keyof S]: S[Name]["valueType"] extends any[] ? S[Name] : never;
};
type FilterToParameterized<S extends ScvProperties | ClientResolverProperties> = {
    [Name in keyof S]: S[Name]["hasParam"] extends true ? S[Name] : never;
};
type FilterToNonParameterized<S extends ScvProperties | ClientResolverProperties> = {
    [Name in keyof S]: S[Name]["hasParam"] extends true ? never : S[Name];
};
type KeysThatDontMapToNever<S extends ScvProperties | ClientResolverProperties> = {
    [Name in keyof S]: S[Name] extends never ? never : Name;
}[keyof S & string];
