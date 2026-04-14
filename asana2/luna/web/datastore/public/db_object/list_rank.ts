import * as ListRankHelpers from "luna/web/datastore/db_object/list_rank_helpers/list_rank_helpers";
export default class ListRank {
    static notInList: ListRank = new ListRank(ListRankHelpers.RANK_NOT_IN_LIST);
    value: string;
    static bisectRanksAvoidCollision(rank1: ListRank | null, rank2: ListRank | null): ListRank {
        return new ListRank(ListRankHelpers.bisectRanksAvoidCollision(rank1?.value ?? null, rank2?.value ?? null));
    }
    static bisect(rank1: ListRank | null, rank2: ListRank | null): ListRank {
        return new ListRank(ListRankHelpers.bisect(rank1?.value ?? null, rank2?.value ?? null));
    }
    static compare(rank1: ListRank, rank2: ListRank): number {
        if (rank1.value < rank2.value) {
            return -1;
        }
        else if (rank1.value > rank2.value) {
            return 1;
        }
        else {
            return 0;
        }
    }
    constructor(value: string) {
        this.value = value;
        ListRankHelpers.validateRank(this.value);
    }
    equals(other: ListRank): boolean {
        return this.value === other.value;
    }
}
