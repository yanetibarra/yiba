import type { ObjectType } from "asana/data_model/generated/object_hierarchy_model";
import * as ObjectId from "asana/web/datastore/object_model/object_id";
export interface RouteId<ObjTypeT extends ObjectType> {
    readonly type: ObjTypeT;
    readonly __routeId: void;
    readonly id: string;
}
export type T<ObjType extends ObjectType> = RouteId<ObjType>;
export function toRouteId<ObjType extends ObjectType>(type: ObjType, dbObjectId: ObjectId.T<ObjType>): RouteId<ObjType> {
    return {
        type,
        id: dbObjectId.id,
    } as RouteId<ObjType>;
}
export function toRouteIdFromString<ObjType extends ObjectType>(type: ObjType, id: string): RouteId<ObjType> {
    return {
        type,
        id,
    } as RouteId<ObjType>;
}
export function toObjectId<ObjType extends ObjectType>(type: ObjType, routeId: RouteId<ObjType>): ObjectId.T<ObjType> {
    return ObjectId.create(type, routeId.id);
}
export function toIntId(routeId: RouteId<any>): number {
    return parseInt(routeId.id, 10);
}
export function equals<ObjTypeT extends ObjectType>(a: RouteId<ObjTypeT>, b: RouteId<ObjTypeT>): boolean {
    return a.type === b.type && a.id === b.id;
}
export function validateRouteId<ObjTypeT extends ObjectType>(type: ObjTypeT, routeId: object | null | undefined): RouteId<ObjTypeT> | null {
    if (!routeId) {
        return null;
    }
    if (!("type" in routeId) || routeId.type !== type) {
        return null;
    }
    if (!("id" in routeId) || typeof routeId.id !== "string") {
        return null;
    }
    return {
        type,
        id: routeId.id,
    } as RouteId<ObjTypeT>;
}
export type TUserLikeRouteId = T<"DomainUser" | "AiTeammate">;
