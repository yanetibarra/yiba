import type { ObjectHierarchyModel } from "luna/tools/data_model_types/object_hierarchy_model";
import type { RecordStore } from "luna/web/datastore/public/record_store";
export type SerializableJSONValue = string | number | boolean | SerializableJSONObject | SerializableJSONArray | null | undefined;
export interface SerializableJSONObject {
    [x: string]: SerializableJSONValue;
}
interface SerializableJSONArray extends Array<SerializableJSONValue> {
}
export interface ServerChangeRequest {
    method: string;
    path: string;
    data: SerializableJSONObject;
    safeToDiscard?: boolean;
    expensive?: boolean;
    loggingMetadata?: Record<string, any>;
}
export interface OptimisticServerChangeRequest<T> extends ServerChangeRequest {
    result?: T;
}
export type OptimisticLocalChangeRequest<T> = {
    serverChangeRequest?: OptimisticServerChangeRequest<T>;
};
export type OptimisticHandler<M extends ObjectHierarchyModel, T> = (store: RecordStore<M>) => OptimisticServerChangeRequest<T>;
export type LocalChangeHandler<M extends ObjectHierarchyModel, T> = (store: RecordStore<M>) => OptimisticLocalChangeRequest<T>;
export type CoalesceHandler = (changeToReplace: ServerChangeRequest) => boolean;
