import type Releasable from "luna/web/tsutil/releasable";
export class ReleasableBase implements Releasable {
    private _isReleased: boolean;
    constructor() {
        this._isReleased = false;
    }
    isReleased(): boolean {
        return this._isReleased;
    }
    release(): void {
        this._isReleased = true;
    }
}
export default class ReleasableImpl extends ReleasableBase {
    private readonly _noopOnDoubleRelease: boolean;
    constructor(private readonly _onRelease: () => void, options?: Partial<ReleasableOptions>) {
        super();
        this._noopOnDoubleRelease = options?.noopOnDoubleRelease ?? true;
    }
    release(): void {
        if (this._noopOnDoubleRelease && this.isReleased()) {
            return;
        }
        super.release();
        this._onRelease();
    }
}
export type ReleasableOptions = {
    noopOnDoubleRelease: boolean;
};
