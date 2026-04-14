import * as Unknown from "luna/web/datastore/public/common/unknown";
import * as Result from "luna/web/tsutil/result";
export type MaskedFragmentRefs<Ref extends string> = Record<Ref, true>;
export type DatastoreResult<V> = Result.Result<Unknown.Unknown, V>;
export type T<V> = DatastoreResult<V>;
export function nullableToDatastoreResultMaybe<U>(nullable: U | null): DatastoreResult<U | null> {
    return nullable as DatastoreResult<U | null>;
}
export const isAccessDenied = <V>(result: Result.Result<Result.FailureResult, V>): result is Unknown.AccessDenied => {
    return result instanceof Unknown.AccessDenied;
};
export const isDoesNotExist = <V>(result: Result.Result<Result.FailureResult, V>): result is Unknown.DoesNotExist => {
    return result instanceof Unknown.DoesNotExist;
};
export const isLoading = <V>(result: Result.Result<Result.FailureResult, V>): result is Unknown.Loading => {
    return result instanceof Unknown.Loading;
};
export const isSearchUnavailable = <V>(result: Result.Result<Result.FailureResult, V>): result is Unknown.SearchUnavailable => {
    return result instanceof Unknown.SearchUnavailable;
};
export const isSuccess = <ValueT>(r: DatastoreResult<ValueT>): r is ValueT & Result.Success<ValueT> => {
    return Result.isSuccess(r);
};
export const isFailure = <ValueT>(r: DatastoreResult<ValueT>): r is Unknown.Unknown => {
    return Result.isFailure(r);
};
export const mapOrElse = <ValueT, MappedValueT>(r: DatastoreResult<ValueT>, f: (value: ValueT) => MappedValueT, defaultValue: MappedValueT | (() => MappedValueT)): MappedValueT => {
    return Result.mapOrElse(r, f, defaultValue);
};
export const all = <ValueT>(results: DatastoreResult<ValueT>[]): DatastoreResult<ValueT[]> => {
    const successes: ValueT[] = [];
    let maybeLoadingFailure;
    for (let i = 0; i < results.length; ++i) {
        const result = results[i];
        if (isLoading(result)) {
            maybeLoadingFailure ??= result;
        }
        else if (isFailure(result)) {
            return result;
        }
        else {
            successes.push(result);
        }
    }
    return maybeLoadingFailure ?? successes;
};
