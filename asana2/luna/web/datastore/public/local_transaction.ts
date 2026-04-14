import type Releasable from "luna/web/tsutil/releasable";
export interface LocalTransaction extends Releasable {
    id: string;
    drop(): void;
    hasUncommittedChangeNonReactive(): boolean;
    addOnChangeOrCommitListener(listener: () => void): void;
    removeOnChangeOrCommitListener(listener: () => void): void;
}
