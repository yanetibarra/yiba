import type { QueryRank } from "luna/backend/data_model/query/rank";
import { InvalidQueryRangeError } from "luna/server/read/services/query_loader/invalid_query_range_error";
import { QueryRankBuilder } from "luna/server/read/services/query_loader/query_rank";
export interface QueryRange {
    lowerDelta: number;
    lowerBound: QueryRank;
    upperBound: QueryRank;
    upperDelta: number;
}
export const QueryRangeBuilder = {
    first(count: number): QueryRange {
        throwErrorWhenCountIsNegative(count);
        return {
            lowerDelta: 0,
            lowerBound: QueryRankBuilder.min(),
            upperBound: QueryRankBuilder.min(),
            upperDelta: count,
        };
    },
    last(count: number): QueryRange {
        throwErrorWhenCountIsNegative(count);
        return {
            lowerDelta: count,
            lowerBound: QueryRankBuilder.max(),
            upperBound: QueryRankBuilder.max(),
            upperDelta: 0,
        };
    },
    all(reasonQueryingForAllIsSafe: string): QueryRange {
        return {
            lowerDelta: 0,
            lowerBound: QueryRankBuilder.min(),
            upperBound: QueryRankBuilder.max(),
            upperDelta: 0,
        };
    },
    absoluteRange(lowerBound: QueryRank, upperBound: QueryRank): QueryRange {
        return { lowerDelta: 0, lowerBound, upperBound, upperDelta: 0 };
    },
    left(inclusiveUpperBound: QueryRank, count: number): QueryRange {
        throwErrorWhenCountIsNegative(count);
        return {
            lowerDelta: count,
            lowerBound: inclusiveUpperBound,
            upperBound: inclusiveUpperBound,
            upperDelta: 0,
        };
    },
    right(inclusiveLowerBound: QueryRank, count: number): QueryRange {
        throwErrorWhenCountIsNegative(count);
        return {
            lowerDelta: 0,
            lowerBound: inclusiveLowerBound,
            upperBound: inclusiveLowerBound,
            upperDelta: count,
        };
    },
    extendRight(count: number, queryRange: QueryRange): QueryRange {
        throwErrorWhenCountIsNegative(count);
        return {
            lowerDelta: queryRange.lowerDelta,
            lowerBound: queryRange.lowerBound,
            upperBound: queryRange.upperBound,
            upperDelta: queryRange.upperDelta + count,
        };
    },
    extendLeft(count: number, queryRange: QueryRange): QueryRange {
        throwErrorWhenCountIsNegative(count);
        return {
            lowerDelta: queryRange.lowerDelta + count,
            lowerBound: queryRange.lowerBound,
            upperBound: queryRange.upperBound,
            upperDelta: queryRange.upperDelta,
        };
    },
};
function throwErrorWhenCountIsNegative(count: number) {
    if (count < 0) {
        throw new InvalidQueryRangeError(`Tried to create QueryRange with negative count: ${count}`);
    }
}
