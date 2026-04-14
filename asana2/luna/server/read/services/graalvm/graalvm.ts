interface JavaInterop {
    type(typename: string): any;
    typeName(obj: any): string;
}
declare const Java: JavaInterop;
interface JavaScriptAdaptersType {
    getTypeName(value: unknown): string;
}
export const JavaScriptAdapters: JavaScriptAdaptersType = typeof Java === "undefined"
    ? null
    : Java.type("com.asana.lunadb.servercomputed.asanaframework.js.adapters.JavaScriptAdapters");
interface CollectionConvertersType {
    asJava(value: unknown): unknown[];
}
export const CollectionConverters: CollectionConvertersType = typeof Java === "undefined" ? null : Java.type("scala.jdk.javaapi.CollectionConverters");
