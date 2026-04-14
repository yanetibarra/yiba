import type { QueryRank } from "asana/shared/query/rank";
import { QueryRankMax, QueryRankMin } from "asana/shared/query/rank";
export class AbsoluteRank {
    readonly type: string;
    readonly values: Array<any>;
    readonly valueFingerprints: Array<string> | null;
    static fromJsonObject(object: Record<string, any>): AbsoluteRank {
        if (object.type === SpecialRank.Min.type) {
            return SpecialRank.Min;
        }
        else if (object.type === SpecialRank.Max.type) {
            return SpecialRank.Max;
        }
        else {
            const values = object.values.map((value: any) => {
                if (AbsoluteRank.isScalar(value)) {
                    return value;
                }
                else if (typeof value === "object") {
                    return AbsoluteRank.fromJsonObject(value);
                }
                else {
                    throw new Error("Unknown AbsoluteRank " + object);
                }
            });
            return new AbsoluteRank(values, object.valueFingerprints);
        }
    }
    static fromValues(values: Array<any>): AbsoluteRank {
        return new AbsoluteRank(values, AbsoluteRank.genValueFingerprints(values));
    }
    static fromServerQueryRank(rank: QueryRank): AbsoluteRank {
        if (rank === QueryRankMin) {
            return SpecialRank.Min;
        }
        else if (rank === QueryRankMax) {
            return SpecialRank.Max;
        }
        else {
            return AbsoluteRank.fromValues(rank);
        }
    }
    static isScalar(value: any): boolean {
        return (typeof value === "boolean" ||
            typeof value === "number" ||
            typeof value === "string" ||
            value === null);
    }
    static genValueFingerprints(values: Array<any>): Array<string> | null {
        return null;
    }
    static compareNumbers(value1: number, value2: number): number {
        const precision = 0.0000001;
        if (Math.abs(value1 - value2) <= precision) {
            return 0;
        }
        else if (value1 > value2) {
            return 1;
        }
        else {
            return -1;
        }
    }
    static compare(rank1: AbsoluteRank, rank2: AbsoluteRank): number {
        if (rank1 === rank2) {
            return 0;
        }
        if (rank1 === SpecialRank.Min || rank2 === SpecialRank.Max) {
            return -1;
        }
        if (rank1 === SpecialRank.Max || rank2 === SpecialRank.Min) {
            return 1;
        }
        const rank1Values = rank1.values;
        const rank2Values = rank2.values;
        const minLength = Math.min(rank1Values.length, rank2Values.length);
        for (let i = 0; i < minLength; i++) {
            const value1 = rank1Values[i];
            const value2 = rank2Values[i];
            if (value1 === value2) {
                continue;
            }
            if (value1 === null) {
                return -1;
            }
            if (value2 === null) {
                return 1;
            }
            const valueType = typeof value1;
            if (valueType !== typeof value2) {
                throw new Error("Rank values have different types");
            }
            switch (valueType) {
                case "number": {
                    const result = AbsoluteRank.compareNumbers(value1, value2);
                    if (result !== 0) {
                        return result;
                    }
                    break;
                }
                case "string":
                case "boolean": {
                    if (value1 < value2) {
                        return -1;
                    }
                    else if (value1 > value2) {
                        return 1;
                    }
                    break;
                }
                case "object": {
                    if (value1 instanceof AbsoluteRank && value2 instanceof AbsoluteRank) {
                        const comparisonResult = AbsoluteRank.compare(value1, value2);
                        if (comparisonResult !== 0) {
                            return comparisonResult;
                        }
                    }
                    else {
                        throw new Error(`Object-values rank values expected to be AbsoluteRank`);
                    }
                    break;
                }
                default:
                    throw new Error(`Unexpected rank value type: ${valueType}`);
            }
        }
        if (rank1Values.length < rank2Values.length) {
            return -1;
        }
        else if (rank1Values.length > rank2Values.length) {
            return 1;
        }
        else {
            return 0;
        }
    }
    constructor(values: Array<any>, valueFingerprints: Array<string> | null, special_type?: string) {
        this.type = special_type ? special_type : "AbsoluteRank";
        this.values = values;
        this.valueFingerprints = valueFingerprints;
        this.values.forEach(value => {
            if (!(AbsoluteRank.isScalar(value) || value instanceof AbsoluteRank)) {
                throw new Error("Illegal rank " + JSON.stringify(value));
            }
        });
    }
    toJsonObject(): object {
        if (this.type === "AbsoluteRank") {
            return {
                type: this.type,
                valueFingerprints: this.valueFingerprints,
                values: this.values.map(value => {
                    if (AbsoluteRank.isScalar(value)) {
                        return value;
                    }
                    else if (value instanceof AbsoluteRank) {
                        return (value as AbsoluteRank).toJsonObject();
                    }
                    else {
                        throw new Error("Unexpected value in AbsoluteRank " + value);
                    }
                }),
            };
        }
        else if (this.type === "SpecialRank.Min" || this.type === "SpecialRank.Max") {
            return { type: this.type };
        }
        else {
            throw new Error("Unknown rank.type " + this.type);
        }
    }
    toServerQueryRank(): QueryRank {
        if (this.type === "AbsoluteRank") {
            return this.values.map(value => {
                if (AbsoluteRank.isScalar(value)) {
                    return value;
                }
                else if (value instanceof AbsoluteRank) {
                    throw new Error("Cannot convert AbsoluteRank with nested AbsoluteRank to server QueryRank.");
                }
                else {
                    throw new Error("Unexpected value in AbsoluteRank " + value);
                }
            });
        }
        else if (this.type === "SpecialRank.Min") {
            return QueryRankMin;
        }
        else if (this.type === "SpecialRank.Max") {
            return QueryRankMax;
        }
        else {
            throw new Error("Unknown rank.type " + this.type);
        }
    }
}
export const SpecialRank: {
    Min: AbsoluteRank;
    Max: AbsoluteRank;
} = {
    Min: new AbsoluteRank([null], null, "SpecialRank.Min"),
    Max: new AbsoluteRank([null], null, "SpecialRank.Max"),
} as const;
