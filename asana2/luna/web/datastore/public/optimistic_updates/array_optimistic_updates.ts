import type * as GenericDbObjectId from "luna/tools/data_model_types/object_id_generic";
import type { ObjectModel } from "luna/tools/data_model_types/object_model";
import type { DatastoreResult } from "luna/web/datastore/public/common/datastore_result";
import OptimisticUpdateLoading from "luna/web/datastore/public/optimistic_updates/optimistic_update_loading";
import * as Result from "luna/web/tsutil/result";
export type ArrayOrUnknown = DatastoreResult<string[]>;
export type ArrayUpdater = (scvArrayValueOrUnknown: ArrayOrUnknown) => ArrayOrUnknown;
export function addToFrontIfNotExists(itemToAdd: GenericDbObjectId.Any<ObjectModel>): ArrayUpdater {
    const rawId = itemToAdd.id;
    return (scvValueOrUnknown: ArrayOrUnknown) => {
        return Result.map(scvValueOrUnknown, scvValue => {
            if (scvValue.indexOf(rawId) === -1) {
                return [rawId, ...scvValue];
            }
            else {
                return scvValue;
            }
        });
    };
}
export function addToBackIfNotExists(itemToAdd: GenericDbObjectId.Any<ObjectModel>): ArrayUpdater {
    const rawId = itemToAdd.id;
    return (scvValueOrUnknown: ArrayOrUnknown) => {
        return Result.map(scvValueOrUnknown, scvValue => {
            if (scvValue.indexOf(rawId) === -1) {
                return [...scvValue, rawId];
            }
            else {
                return scvValue;
            }
        });
    };
}
export type CompareFunction = (a: string, b: string) => number;
export function insertInOrderIfNotExists(itemToAdd: GenericDbObjectId.Any<ObjectModel>, compareFn: CompareFunction): ArrayUpdater {
    const rawId = itemToAdd.id;
    return (scvValueOrUnknown: ArrayOrUnknown) => {
        return Result.map(scvValueOrUnknown, scvValue => {
            if (scvValue.indexOf(rawId) === -1) {
                const insertionPoint = scvValue.findIndex(existingId => compareFn(rawId, existingId) <= 0);
                if (insertionPoint === -1) {
                    return [...scvValue, rawId];
                }
                return [
                    ...scvValue.slice(0, insertionPoint),
                    rawId,
                    ...scvValue.slice(insertionPoint),
                ];
            }
            else {
                return scvValue;
            }
        });
    };
}
export function insertAfterTargetOrBackIfNotExists(itemToAdd: GenericDbObjectId.Any<ObjectModel>, targetItem: GenericDbObjectId.Any<ObjectModel>): ArrayUpdater {
    const rawId = itemToAdd.id;
    return (scvValueOrUnknown: ArrayOrUnknown) => {
        return Result.map(scvValueOrUnknown, scvValue => {
            if (scvValue.indexOf(rawId) === -1) {
                const targetIndex = scvValue.indexOf(targetItem.id);
                if (targetIndex === -1) {
                    return [...scvValue, rawId];
                }
                return [
                    ...scvValue.slice(0, targetIndex + 1),
                    rawId,
                    ...scvValue.slice(targetIndex + 1),
                ];
            }
            else {
                return scvValue;
            }
        });
    };
}
export function insertBeforeTargetOrFrontIfNotExists(itemToAdd: GenericDbObjectId.Any<ObjectModel>, targetItem: GenericDbObjectId.Any<ObjectModel>): ArrayUpdater {
    const rawId = itemToAdd.id;
    return (scvValueOrUnknown: ArrayOrUnknown) => {
        return Result.map(scvValueOrUnknown, scvValue => {
            if (scvValue.indexOf(rawId) === -1) {
                const targetIndex = scvValue.indexOf(targetItem.id);
                if (targetIndex === -1) {
                    return [rawId, ...scvValue];
                }
                return [...scvValue.slice(0, targetIndex), rawId, ...scvValue.slice(targetIndex)];
            }
            else {
                return scvValue;
            }
        });
    };
}
export const compareNumericalIds: CompareFunction = (a, b) => {
    const isNumeric = (s: string) => !!s.match(/^[0-9]+$/);
    if (isNumeric(a) && isNumeric(b)) {
        return parseInt(a, 10) - parseInt(b, 10);
    }
    return a < b ? -1 : a > b ? 1 : 0;
};
export function removeAll(itemToRemove: GenericDbObjectId.Any<ObjectModel>): ArrayUpdater {
    const rawId = itemToRemove.id;
    return (scvValueOrUnknown: ArrayOrUnknown) => {
        return Result.map(scvValueOrUnknown, scvValue => scvValue.filter(value => value !== rawId));
    };
}
export const setEmpty: ArrayUpdater = () => [];
export const makeLoading: ArrayUpdater = () => new OptimisticUpdateLoading();
