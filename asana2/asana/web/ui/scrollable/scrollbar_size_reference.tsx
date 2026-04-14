import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export class ScrollbarSizeReference extends PureComponent<{}, {}> {
    static readonly displayName = "ScrollbarSizeReference";
    private _ref = React.createRef<HTMLDivElement>();
    measureHeight(): number | null | undefined {
        const element = this._ref.current;
        if (!element) {
            return null;
        }
        return element.offsetHeight - element.clientHeight;
    }
    measureWidth(): number | null | undefined {
        const element = this._ref.current;
        if (!element) {
            return null;
        }
        return element.offsetWidth - element.clientWidth;
    }
    render(): React.ReactNode {
        return (<div data-testid="ScrollbarSizeReference" className="ScrollbarSizeReference" ref={this._ref}/>);
    }
}
