import type { QueryRange as ServerQueryRange } from "luna/server/read/services/query_loader/query_range";
import { AbsoluteRank, SpecialRank } from "luna/web/datastore/public/query/rank";
import * as Collections from "luna/web/tsutil/collections";
import sortedJson from "luna/web/tsutil/sorted_json";
abstract class QueryRange {
    type!: "AbsoluteRange" | "RelativeRange" | "InternalNodeRange";
    static fromJsonObject(object: Record<string, any>): QueryRange.Range {
        if (object.type === "AbsoluteRange") {
            return QueryRange.AbsoluteRange.fromJsonObject(object);
        }
        else if (object.type === "RelativeRange") {
            return QueryRange.RelativeRange.fromJsonObject(object);
        }
        else if (object.type === "NodeRange") {
            return QueryRange.InternalNodeRange.fromJsonObject(object);
        }
        else {
            throw new Error("Unknown QueryRange " + JSON.stringify(object));
        }
    }
    static serializeJson(object: any): object {
        if (object instanceof QueryRange) {
            return object.toJsonObject();
        }
        return object;
    }
    abstract toJsonObject(parentDefaultValue?: QueryRange.LeafQueryRange): object;
    abstract extendRight(count: number): QueryRange.Range;
    abstract extendLeft(count: number): QueryRange.Range;
    abstract rightOffset(): number;
    abstract leftOffset(): number;
    abstract isRightInfinite(): boolean;
    abstract isLeftInfinite(): boolean;
    abstract isAbsolute(): boolean;
}
namespace QueryRange {
    export type Range = AbsoluteRange | RelativeRange | InternalNodeRange;
    export type StabilizedRange = AbsoluteRange | InternalNodeRange;
    export type LeafQueryRange = AbsoluteRange | RelativeRange;
    export class AbsoluteRange extends QueryRange {
        static readonly All: AbsoluteRange = new AbsoluteRange(SpecialRank.Min, SpecialRank.Max);
        type = "AbsoluteRange" as const;
        lower_bound: AbsoluteRank;
        upper_bound: AbsoluteRank;
        constructor(lower_bound: AbsoluteRank, upper_bound: AbsoluteRank) {
            super();
            this.lower_bound = lower_bound;
            this.upper_bound = upper_bound;
        }
        static fromJsonObject(object: Record<string, any>): AbsoluteRange {
            return new AbsoluteRange(AbsoluteRank.fromJsonObject(object.lower_bound), AbsoluteRank.fromJsonObject(object.upper_bound));
        }
        contains(rank: AbsoluteRank): boolean {
            return (AbsoluteRank.compare(rank, this.lower_bound) > 0 &&
                AbsoluteRank.compare(rank, this.upper_bound) < 0);
        }
        extendRight(count: number): QueryRange.RelativeRange {
            return new RelativeRange(0, this.lower_bound, this.upper_bound, count);
        }
        extendLeft(count: number): QueryRange.RelativeRange {
            return new RelativeRange(count, this.lower_bound, this.upper_bound, 0);
        }
        toJsonObject(_parentDefaultValue?: LeafQueryRange): object {
            return {
                type: "AbsoluteRange",
                lower_bound: this.lower_bound.toJsonObject(),
                upper_bound: this.upper_bound.toJsonObject(),
            };
        }
        rightOffset(): number {
            return 0;
        }
        leftOffset(): number {
            return 0;
        }
        isRightInfinite(): boolean {
            return this.upper_bound === SpecialRank.Max;
        }
        isLeftInfinite(): boolean {
            return this.lower_bound === SpecialRank.Min;
        }
        isAbsolute(): boolean {
            return true;
        }
    }
    export class RelativeRange extends QueryRange {
        type = "RelativeRange" as const;
        lower_delta: number;
        lower_bound: AbsoluteRank;
        upper_bound: AbsoluteRank;
        upper_delta: number;
        static fromJsonObject(object: Record<string, any>): RelativeRange {
            return new RelativeRange(object.lower_delta, AbsoluteRank.fromJsonObject(object.lower_bound), AbsoluteRank.fromJsonObject(object.upper_bound), object.upper_delta);
        }
        static fromServerQueryRange(queryRange: ServerQueryRange): RelativeRange {
            return new RelativeRange(queryRange.lowerDelta, AbsoluteRank.fromServerQueryRank(queryRange.lowerBound), AbsoluteRank.fromServerQueryRank(queryRange.upperBound), queryRange.upperDelta);
        }
        constructor(lower_delta: number, lower_bound: AbsoluteRank, upper_bound: AbsoluteRank, upper_delta: number) {
            super();
            this.lower_delta = lower_delta;
            this.lower_bound = lower_bound;
            this.upper_bound = upper_bound;
            this.upper_delta = upper_delta;
        }
        toJsonObject(_parentDefaultValue?: LeafQueryRange): object {
            return {
                type: "RelativeRange",
                lower_delta: this.lower_delta,
                lower_bound: this.lower_bound.toJsonObject(),
                upper_bound: this.upper_bound.toJsonObject(),
                upper_delta: this.upper_delta,
            };
        }
        toServerQueryRange(): ServerQueryRange {
            return {
                lowerDelta: this.lower_delta,
                lowerBound: this.lower_bound.toServerQueryRank(),
                upperBound: this.upper_bound.toServerQueryRank(),
                upperDelta: this.upper_delta,
            };
        }
        extendRight(count: number): QueryRange.RelativeRange {
            return new RelativeRange(this.lower_delta, this.lower_bound, this.upper_bound, this.upper_delta + count);
        }
        extendLeft(count: number): QueryRange.RelativeRange {
            return new RelativeRange(this.lower_delta + count, this.lower_bound, this.upper_bound, this.upper_delta);
        }
        rightOffset(): number {
            return this.upper_delta;
        }
        leftOffset(): number {
            return this.lower_delta;
        }
        isRightInfinite(): boolean {
            return this.upper_bound === SpecialRank.Max;
        }
        isLeftInfinite(): boolean {
            return this.lower_bound === SpecialRank.Min;
        }
        isAbsolute(): boolean {
            return false;
        }
    }
    export class InternalNodeRange extends QueryRange {
        type = "InternalNodeRange" as const;
        static fromJsonObject(object: Record<string, any>): InternalNodeRange {
            if (object.node_type && object.node_type !== "ids") {
                throw new Error(`Expected node_type to be 'ids' but got '${object.node_type}'`);
            }
            const defaultValue = object.default_val !== undefined
                ? QueryRange.fromJsonObject(object.default_val)
                : undefined;
            if (defaultValue && !isLeafQueryRange(defaultValue)) {
                throw new Error("Expected default_val to be a LeafQueryRange");
            }
            const currentNodeValue = object.current_node_val !== undefined
                ? QueryRange.fromJsonObject(object.current_node_val)
                : undefined;
            if (currentNodeValue && !isLeafQueryRange(currentNodeValue)) {
                throw new Error("Expected current_node_val to be a LeafQueryRange");
            }
            return new InternalNodeRange(Collections.map(object.values, (value: any) => QueryRange.fromJsonObject(value)), defaultValue, currentNodeValue);
        }
        constructor(public idToRange: Record<string, QueryRange.Range>, public defaultValue?: LeafQueryRange | undefined, public currentNodeValue?: LeafQueryRange | undefined) {
            super();
        }
        toJsonObject(parentDefaultValue?: LeafQueryRange): object {
            const result: Record<string, any> = {
                type: "NodeRange",
                node_type: "ids",
                values: Collections.map(this.idToRange, value => value.toJsonObject(this.defaultValue ?? parentDefaultValue)),
            };
            if (this.defaultValue !== undefined && this.defaultValue !== parentDefaultValue) {
                result.default_val = this.defaultValue.toJsonObject();
            }
            if (this.currentNodeValue !== undefined &&
                this.currentNodeValue !== parentDefaultValue) {
                result.current_node_val = this.currentNodeValue.toJsonObject();
            }
            return result;
        }
        extendRight(count: number): QueryRange.InternalNodeRange {
            return this._extendRecursively(range => range.extendRight(count));
        }
        extendCurrentNodeValueRight(count: number): QueryRange.InternalNodeRange {
            return this.extendRightWithPath(count, []);
        }
        extendRightWithPath(count: number, path: string[]): QueryRange.InternalNodeRange {
            const prevRange = this.getRangeForPath(path);
            const extendedRange = prevRange!.extendRight(count);
            return this.setRangeForPath(extendedRange, path);
        }
        extendLeft(count: number): QueryRange.InternalNodeRange {
            return this._extendRecursively(range => range.extendLeft(count));
        }
        extendCurrentNodeValueLeft(count: number): QueryRange.InternalNodeRange {
            return this.extendLeftWithPath(count, []);
        }
        extendLeftWithPath(count: number, path: string[]): QueryRange.InternalNodeRange {
            const prevRange = this.getRangeForPath(path);
            const extendedRange = prevRange!.extendLeft(count);
            return this.setRangeForPath(extendedRange, path);
        }
        isLeftInfinite(): boolean {
            return (Object.values(this.idToRange).every(r => r.isLeftInfinite()) &&
                (this.currentNodeValue === undefined || this.currentNodeValue.isLeftInfinite()));
        }
        isRightInfinite(): boolean {
            return (Object.values(this.idToRange).every(r => r.isRightInfinite()) &&
                (this.currentNodeValue === undefined || this.currentNodeValue.isRightInfinite()));
        }
        rightOffset(): number {
            return this._leafSum(r => r.rightOffset());
        }
        leftOffset(): number {
            return this._leafSum(r => r.leftOffset());
        }
        isAbsolute(): boolean {
            return (Object.values(this.idToRange).every(r => r.isAbsolute()) &&
                (this.currentNodeValue === undefined || this.currentNodeValue.isAbsolute()));
        }
        getRangeForPath(path: string[]): LeafQueryRange | undefined {
            if (path.length === 0) {
                return this.currentNodeValue;
            }
            const [currentId, ...restIds] = path;
            if (!(currentId in this.idToRange)) {
                return this.defaultValue;
            }
            const nextRange = this.idToRange[currentId];
            if (isLeafQueryRange(nextRange)) {
                return path.length === 1 ? nextRange : this.defaultValue;
            }
            return nextRange.getRangeForPath(restIds) ?? this.defaultValue;
        }
        setRangeForPath(range: LeafQueryRange, path: string[]): QueryRange.InternalNodeRange {
            if (path.length === 0) {
                return new InternalNodeRange(this.idToRange, this.defaultValue, range);
            }
            const [currId, ...restIds] = path;
            const existingChildRange = this.idToRange[currId];
            let newChildRange;
            if (existingChildRange?.type === "InternalNodeRange") {
                newChildRange = existingChildRange.setRangeForPath(range, restIds);
            }
            else if (path.length === 1) {
                newChildRange = range;
            }
            else {
                newChildRange = new InternalNodeRange({}, this.defaultValue, existingChildRange ?? this.defaultValue).setRangeForPath(range, restIds);
            }
            return new InternalNodeRange({ ...this.idToRange, [currId]: newChildRange }, this.defaultValue, this.currentNodeValue);
        }
        private _extendRecursively(extendOp: (range: QueryRange.Range) => QueryRange.Range) {
            const defaultValue = this.defaultValue !== undefined
                ? (extendOp(this.defaultValue) as LeafQueryRange)
                : undefined;
            const currentNodeValue = this.currentNodeValue !== undefined
                ? (extendOp(this.currentNodeValue) as LeafQueryRange)
                : undefined;
            const idToRange: Record<string, QueryRange.Range> = {};
            Object.keys(this.idToRange).forEach((id: string) => {
                idToRange[id] = extendOp(this.idToRange[id]);
            });
            return new InternalNodeRange(idToRange, defaultValue, currentNodeValue);
        }
        private _leafSum(property: (node: QueryRange.Range) => number): number {
            let sum = 0;
            Object.values(this.idToRange).forEach(r => {
                sum += property(r);
            });
            return sum;
        }
    }
    export function isStabilizedRange(range: QueryRange): range is StabilizedRange {
        return range.isAbsolute();
    }
    export function isLeafQueryRange(range: QueryRange): range is LeafQueryRange {
        return range.type === "AbsoluteRange" || range.type === "RelativeRange";
    }
    export function equals(first: QueryRange, second: QueryRange): boolean {
        return sortedJson(first.toJsonObject()) === sortedJson(second.toJsonObject());
    }
}
export { QueryRange as default };
