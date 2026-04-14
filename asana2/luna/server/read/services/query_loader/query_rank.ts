import { type QueryRank, QueryRankMax, QueryRankMin, type QueryRankValues, } from "luna/backend/data_model/query/rank";
export const QueryRankBuilder = {
    finite(queryRankValueArray: QueryRankValues): QueryRank {
        return queryRankValueArray;
    },
    max(): QueryRank {
        return QueryRankMax;
    },
    min(): QueryRank {
        return QueryRankMin;
    },
};
