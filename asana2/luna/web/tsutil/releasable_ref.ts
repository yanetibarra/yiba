import type Releasable from "luna/web/tsutil/releasable";
export class ReleasableRef {
    private _releasable: Releasable | null = null;
    update(releasable: Releasable): void {
        if (this._releasable === releasable) {
            return;
        }
        this.ensureReleased();
        this._releasable = releasable;
    }
    ensureReleased(): void {
        if (!this._releasable) {
            return;
        }
        if (!this._releasable.isReleased()) {
            this._releasable.release();
        }
        this._releasable = null;
    }
}
