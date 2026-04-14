export type ComponentWithNames = {
    displayName: string;
    semanticName?: string;
    featureName?: string;
};
export interface LoggedComponent<CommonFields = {}> {
    getLoggingFields(props: any, state?: any): LogFields<CommonFields>;
}
export type SnakeToCamelCase<S extends string> = S extends `${infer T}_${infer U}` ? `${T}${Capitalize<SnakeToCamelCase<U>>}` : S;
export type CamelToSnakeCase<S extends string> = S extends `${infer T}${infer U}` ? `${T extends Capitalize<T> ? "_" : ""}${Lowercase<T>}${CamelToSnakeCase<U>}` : S;
export type LogFields<LogSpec> = {
    [K in keyof LogSpec as SnakeToCamelCase<K & string>]: LogSpec[K & string];
};
type LogMetadata = {
    logParent?: any;
    featureName?: string;
    semanticName?: string;
};
export type PropsWithLogMetadata<PropsT> = PropsT & LogMetadata;
