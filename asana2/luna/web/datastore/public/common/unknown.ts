import { FailureResult } from "luna/web/tsutil/result";
export interface UnknownObjectInfo {
    unknownObjectId: string;
    unknownObjectType: string;
}
export type UnknownErrorName = "UnknownError" | "LoadingError" | "SearchUnavailableError" | "AccessDeniedError" | "DoesNotExistError" | "Skipped";
export class Unknown extends FailureResult {
    readonly errorName: UnknownErrorName = "UnknownError";
    readonly name: UnknownErrorName = "UnknownError";
    static fieldPathHint(fieldPath: ReadonlyArray<string>): string {
        return fieldPath.length > 0 ? ` (from ${fieldPath.join(".")})` : "";
    }
    constructor(private _unknownReason: string, readonly fieldPath: ReadonlyArray<string> = []) {
        super(_unknownReason + Unknown.fieldPathHint(fieldPath));
    }
    propagateFromField(fieldName: string): Unknown {
        return new Unknown(this._unknownReason, [fieldName, ...this.fieldPath]);
    }
    get safeToLogReasonWithFieldPath(): string {
        return this.safeToLogReason() + Unknown.fieldPathHint(this.fieldPath);
    }
    protected safeToLogReason(): string {
        return this.errorName;
    }
}
export class Loading extends Unknown {
    readonly errorName = "LoadingError" as const;
    name = "LoadingError" as const;
    constructor(private _verboseReason: string, private _safeToLogReason?: string, fieldPath: ReadonlyArray<string> = []) {
        super(`Loading: ${_verboseReason}`, fieldPath);
    }
    override propagateFromField(fieldName: string): Loading {
        return new Loading(this._verboseReason, this._safeToLogReason, [
            fieldName,
            ...this.fieldPath,
        ]);
    }
    loadingSource(): string {
        return "(unknown source)";
    }
    protected safeToLogReason(): string {
        return this._safeToLogReason ?? super.safeToLogReason();
    }
}
export class SearchUnavailable extends Unknown {
    readonly errorName = "SearchUnavailableError" as const;
    name = "SearchUnavailableError" as const;
    constructor(private _reason: string, private _source: string, fieldPath: ReadonlyArray<string> = []) {
        super(`${_reason}, source ${_source}`, fieldPath);
    }
    override propagateFromField(fieldName: string): SearchUnavailable {
        return new SearchUnavailable(this._reason, this._source, [fieldName, ...this.fieldPath]);
    }
}
export class AccessDenied extends Unknown {
    readonly errorName = "AccessDeniedError" as const;
    name = "AccessDeniedError" as const;
    constructor(private _reason: string, fieldPath: ReadonlyArray<string> = [], public unknownObjectInfo?: UnknownObjectInfo | undefined) {
        super(`AccessDenied: ${_reason}`, fieldPath);
    }
    override propagateFromField(fieldName: string): AccessDenied {
        return new AccessDenied(this._reason, [fieldName, ...this.fieldPath], this.unknownObjectInfo);
    }
}
export class DoesNotExist extends Unknown {
    readonly errorName = "DoesNotExistError" as const;
    name = "DoesNotExistError" as const;
    constructor(private _reason: string, fieldPath: ReadonlyArray<string> = []) {
        super(`DoesNotExist: ${_reason}`, fieldPath);
    }
    override propagateFromField(fieldName: string): DoesNotExist {
        return new DoesNotExist(this._reason, [fieldName, ...this.fieldPath]);
    }
}
export type LunaDbUnknownMarker = string;
export function unknownFromMarker(marker: string, message: string, unknownObjectInfo?: UnknownObjectInfo): Unknown {
    switch (marker) {
        case "does_not_exist":
            return new DoesNotExist(message);
        case "access_denied":
            return new AccessDenied(message, [], unknownObjectInfo);
        default:
            if (marker.indexOf("search_unavailable") >= 0) {
                return new SearchUnavailable(marker, message);
            }
            throw new Error("Unexpected unknown type: " + marker);
    }
}
export function hasLoadingFields(fragmentOrProjection: Record<string, any>): boolean {
    return Object.values(fragmentOrProjection).some(field => field instanceof Loading);
}
