import type { DbObjectTypes, AllObjectTypes, Supertypes, ObjectHierarchyModel, ComputedObjectTypes, } from "luna/tools/data_model_types/object_hierarchy_model";
import type * as ObjectId from "luna/tools/data_model_types/object_id_generic";
import type { TypeRecord, ScalarPropertyName, ScalarPropertyType, ScvParameters, ScvPropertyType, ArrayScvNames, ScalarPropertiesOfType, ListPropertyName, ListElementType, ScvReturnType, IObjectId, NonParameterizedScvNames, ParameterizedScvNames, ClientResolverParameters, NonParameterizedClientResolverNames, ParameterizedClientResolverNames, ClientResolverPropertyType, } from "luna/tools/data_model_types/type_record";
import type { DatastoreResult } from "luna/web/datastore/public/common/datastore_result";
import type ListRank from "luna/web/datastore/public/db_object/list_rank";
import type { LocalTransaction } from "luna/web/datastore/public/local_transaction";
import type * as ModelObjectCreateRequest from "luna/web/datastore/public/object/model_object_create_request_generic";
import type { ArrayUpdater } from "luna/web/datastore/public/optimistic_updates/array_optimistic_updates";
import type QueryRange from "luna/web/datastore/public/query/query_range";
import type { ServerChangeRequest } from "luna/web/datastore/public/server_change_request";
export type MapScvTypeToInternalDatastore<T extends ScvReturnType> = T extends IObjectId | null ? string | null : T extends IObjectId ? string : T extends IObjectId[] ? string[] : T;
export interface RecordStore<M extends ObjectHierarchyModel> extends ReadonlyRecordStore<M> {
    createDbObject<R extends TypeRecord<AllObjectTypes<M>>>(request: ModelObjectCreateRequest.IModelObjectCreateRequest): ObjectRecordProxy<M, R>;
    createDbObjectWithId<ObjType extends DbObjectTypes<M>>(request: ModelObjectCreateRequest.IModelObjectCreateRequest<ObjType>, id: ObjectId.T<M, ObjType>): ObjectId.T<M, ObjType>;
    reserveId<ObjType extends DbObjectTypes<M>>(type: ObjType): ObjectId.T<M, ObjType>;
    createComputedObject<ObjType extends ComputedObjectTypes<M>>(request: ModelObjectCreateRequest.IModelObjectCreateRequest<ObjType>, id: ObjectId.LanguageAgnosticIdElement[] | IObjectId): ObjectId.T<M, ObjType>;
    getRecord<R extends TypeRecord<AllObjectTypes<M>> = never>(id: ObjectId.T<M, R["modelTypeName"]>): ObjectRecordProxy<M, R>;
    commitLocalTransaction(localTransaction: LocalTransaction, unsafeTransformBeforeCommit?: (scheduledRequests: ServerChangeRequest[]) => ServerChangeRequest[]): ServerChangeRequest[];
}
export interface ReadonlyRecordStore<M extends ObjectHierarchyModel> {
    getRecord<R extends TypeRecord<AllObjectTypes<M>> = never>(id: ObjectId.T<M, R["modelTypeName"]>): ReadonlyObjectRecordProxy<M, R>;
}
export interface ObjectRecordProxy<M extends ObjectHierarchyModel, R extends TypeRecord<AllObjectTypes<M>>> extends ReadonlyObjectRecordProxy<M, R> {
    setObjectAccessDenied(): void;
    setProperty<PropertyName extends ScalarPropertyName<R>>(propertyName: PropertyName, value: ScalarPropertyType<R, PropertyName>): void;
    setScv<ScvName extends NonParameterizedScvNames<R>>(scvName: ScvName, value: DatastoreResult<ScvPropertyType<R, ScvName>>): void;
    setParameterizedScv<ScvName extends ParameterizedScvNames<R>>(scvName: ScvName, params: ScvParameters, value: DatastoreResult<ScvPropertyType<R, ScvName>>): void;
    updateParameterizedScv<ScvName extends ParameterizedScvNames<R>>(scvName: ScvName, shouldUpdate: (params: ScvParameters) => boolean, value: DatastoreResult<ScvPropertyType<R, ScvName>>): void;
    upsertArrayScv<ScvName extends ArrayScvNames<R>>(scvName: ScvName, valueMutation: ArrayUpdater): void;
    upsertParameterizedArrayScv<ScvName extends ArrayScvNames<R>>(scvName: ScvName, params: ScvParameters, valueMutation: ArrayUpdater): void;
    updateParameterizedArrayScv<ScvName extends ArrayScvNames<R>>(scvName: ScvName, shouldUpdate: (params: ScvParameters) => boolean, valueMutation: ArrayUpdater): void;
    updateArrayProperty<ElementType extends AllObjectTypes<M>, PropertyName extends ScalarPropertiesOfType<R, ObjectId.T<M, ElementType>[] | null>>(propertyName: PropertyName, elementType: ElementType, valueMutation: ArrayUpdater): void;
    addElementToList<PropertyName extends ListPropertyName<R>, ElementType extends ListElementType<R, PropertyName>>(listPropertyName: PropertyName, elementId: ObjectId.T<M, ElementType>, rank: ListRank): void;
    updateRank<PropertyName extends ListPropertyName<R>, ElementType extends ListElementType<R, PropertyName>>(listPropertyName: PropertyName, elementId: ObjectId.T<M, ElementType>, newRank: ListRank): void;
    removeElementFromList<PropertyName extends ListPropertyName<R>, ElementType extends ListElementType<R, PropertyName>>(listPropertyName: PropertyName, elementId: ObjectId.T<M, ElementType>): void;
    confirmQuery(queryName: string, params: Record<string, any>, range: QueryRange.AbsoluteRange | QueryRange.RelativeRange, idsToIncludeEvenIfStale?: Set<string>): void;
}
export interface ReadonlyObjectRecordProxy<M extends ObjectHierarchyModel, R extends TypeRecord<AllObjectTypes<M>>> {
    getId(): ObjectId.T<M, R["modelTypeName"]>;
    getType(): DatastoreResult<string>;
    getProperty<PropertyName extends ScalarPropertyName<R>>(propertyName: PropertyName): DatastoreResult<ScalarPropertyType<R, PropertyName>>;
    getClientResolverValue<ClientResolverName extends NonParameterizedClientResolverNames<R>>(clientResolverName: ClientResolverName): DatastoreResult<ClientResolverPropertyType<R, ClientResolverName>>;
    getParameterizedClientResolverValue<ClientResolverName extends ParameterizedClientResolverNames<R>>(clientResolverName: ClientResolverName, params: ClientResolverParameters): DatastoreResult<ClientResolverPropertyType<R, ClientResolverName>>;
    getScv<ScvName extends NonParameterizedScvNames<R>>(scvName: ScvName): DatastoreResult<MapScvTypeToInternalDatastore<ScvPropertyType<R, ScvName>>>;
    getParameterizedScv<ScvName extends ParameterizedScvNames<R>>(scvName: ScvName, params: ScvParameters): DatastoreResult<MapScvTypeToInternalDatastore<ScvPropertyType<R, ScvName>>>;
    getScvStaleSinceVersion_DO_NOT_USE<ScvName extends NonParameterizedScvNames<R>>(scvName: ScvName): number | null;
    rank<PropertyName extends ListPropertyName<R>, ElementType extends ListElementType<R, PropertyName>>(listPropertyName: PropertyName, elementId: ObjectId.T<M, ElementType>, allowStaleData?: boolean): ListRank | null;
    knownQueryResults(queryName: string, params: Record<string, any>): ObjectId.ObjectId<any>[];
    knownRanks<PropertyName extends ListPropertyName<R>>(definingObjectType: Supertypes<M, R["modelTypeName"]>, listPropertyName: PropertyName): ListRank[];
}
