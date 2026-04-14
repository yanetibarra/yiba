import type { QueryRank, QueryRankValues } from "asana/shared/query/rank";
export interface ResultEntry<ResultType> {
    rank: QueryRankValues;
    result: ResultType;
}
export interface PaginationResult<ResultType> {
    matchingEntries: ResultEntry<ResultType>[];
    lowerBound: QueryRank;
    upperBound: QueryRank;
    hitMaxQueryLimit: boolean;
}
