export type Result<ErrorT extends FailureResult, ValueT> = (ErrorT & Failure<ErrorT>) | (ValueT & Success<ValueT>);
export type T<E extends FailureResult, ValueT> = Result<E, ValueT>;
export class FailureResult {
    private __isFailureResult!: void;
    constructor(public reason: string) { }
}
export interface Failure<ErrorT extends FailureResult> {
    __resultFailure?: ErrorT;
}
export interface Success<ValueT> {
    __resultSuccess?: ValueT;
}
export const isFailure = <ErrorT extends FailureResult, ValueT>(r: Result<ErrorT, ValueT>): r is ErrorT & Failure<ErrorT> => {
    return r instanceof FailureResult;
};
export const isSuccess = <ErrorT extends FailureResult, ValueT>(r: Result<ErrorT, ValueT>): r is ValueT & Success<ValueT> => {
    return !isFailure(r);
};
export const map = <ErrorT extends FailureResult, ValueT, MappedValueT>(r: Result<ErrorT, ValueT>, f: (value: ValueT) => MappedValueT): Result<ErrorT, MappedValueT> => {
    return isFailure(r) ? r : f(r) as unknown as Result<ErrorT, MappedValueT>;
};
export const mapOrElse = <ErrorT extends FailureResult, ValueT, MappedValueT>(r: Result<ErrorT, ValueT>, f: (value: ValueT) => MappedValueT, defaultValue: MappedValueT | (() => MappedValueT)): MappedValueT => {
    return isFailure(r) ? (defaultValue instanceof Function ? defaultValue() : defaultValue) : f(r);
};
export const forEach: typeof map = map;
export const value = <ValueT>(r: Result<FailureResult, ValueT>): ValueT | null => {
    return isFailure(r) ? null : r;
};
export const valueOrElse = <ErrorT extends FailureResult, ValueT, DefaultValueT extends ValueT>(r: Result<ErrorT, ValueT>, defaultValue: (err: ErrorT) => DefaultValueT): ValueT => {
    return isFailure(r) ? defaultValue(r) : r;
};
export const valueOrThrow = <ErrorT extends FailureResult, ValueT>(r: Result<ErrorT, ValueT>): ValueT => {
    return valueOrElse(r, failure => {
        throw new Error(`Result.valueOrThrow called with Failure: ${failure.reason}`);
    });
};
export const valueOrNull = <ErrorT extends FailureResult, ValueT>(r: Result<ErrorT, ValueT>): (ValueT & Success<ValueT>) | null => (isSuccess(r) ? r : null);
export const errorOrNull = <ErrorT extends FailureResult, ValueT>(r: Result<ErrorT, ValueT>): (ErrorT & Failure<ErrorT>) | null => (isFailure(r) ? r : null);
export const all = <ErrorT extends FailureResult, ValueT>(results: Result<ErrorT, ValueT>[]): Result<ErrorT, ValueT[]> => {
    const successes: ValueT[] = [];
    for (let i = 0; i < results.length; ++i) {
        const result = results[i]!;
        if (isFailure(result)) {
            return result;
        }
        successes.push(result);
    }
    return successes;
};
