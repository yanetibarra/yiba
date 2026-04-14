export type QueryRankValue = string | number | boolean | null;
export type QueryRankValues = QueryRankValue[];
export const QueryRankMax = "MAX" as const;
export const QueryRankMin = "MIN" as const;
export type QueryRank = QueryRankValues | typeof QueryRankMax | typeof QueryRankMin;
export function queryRanksEqual(rank1: QueryRank, rank2: QueryRank): boolean {
    return compareQueryRanks(rank1, rank2) === 0;
}
export function compareQueryRanks(rank1: QueryRank, rank2: QueryRank): number {
    if (rank1 === rank2) {
        return 0;
    }
    if (rank1 === QueryRankMax || rank2 === QueryRankMin) {
        return 1;
    }
    if (rank1 === QueryRankMin || rank2 === QueryRankMax) {
        return -1;
    }
    return compareRankArrays(rank1, rank2);
}
export function compareRankArrays(rank1: QueryRankValues, rank2: QueryRankValues): number {
    for (let i = 0; i < rank1.length; ++i) {
        if (i === rank2.length) {
            return 1;
        }
        const cmp = compareRankPrimitives(rank1[i], rank2[i]);
        if (cmp !== 0) {
            return cmp;
        }
    }
    return rank1.length - rank2.length;
}
export function compareRankPrimitives(rank1: QueryRankValue, rank2: QueryRankValue): number {
    if (rank1 === null) {
        return rank2 === null ? 0 : 1;
    }
    else if (rank2 === null) {
        return -1;
    }
    return rank1 < rank2 ? -1 : rank1 > rank2 ? 1 : 0;
}
