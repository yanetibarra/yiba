import * as Unknown from "luna/web/datastore/public/common/unknown";
export default class OptimisticUpdateLoading extends Unknown.Loading {
    constructor(fieldPath: ReadonlyArray<string> = []) {
        super("Optimistically set to loading", "Optimistically set to loading", fieldPath);
    }
    override propagateFromField(fieldName: string): OptimisticUpdateLoading {
        return new OptimisticUpdateLoading([fieldName, ...this.fieldPath]);
    }
    override loadingSource(): string {
        return `OptimisticUpdateLoading for ${this.fieldPath.join(".")}`;
    }
}
