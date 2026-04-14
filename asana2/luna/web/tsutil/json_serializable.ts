export type JSONPrimitive = string | number | boolean | null | undefined;
export type JSONValue = JSONPrimitive | JSONValue[] | {
    [key: string]: JSONValue;
};
export type AssertJSONCompatible<T extends JSONCompatible<T>> = T;
type JSONCompatible<T> = unknown extends T ? never : {
    [P in keyof T]: T[P] extends JSONValue ? T[P] : T[P] extends NotAssignableToJson ? never : JSONCompatible<T[P]>;
};
type NotAssignableToJson = bigint | symbol | Function;
