import React from "react";
import ReactDOM from "react-dom";
export interface FindAnchorDOMNodeProps {
    render: ({ updateAnchorRef, anchorRef, }: {
        updateAnchorRef: () => void;
        anchorRef: React.MutableRefObject<HTMLElement | null>;
    }) => React.ReactNode;
}
export class FindAnchorDOMNode extends React.PureComponent<FindAnchorDOMNodeProps> {
    private _anchorRef: React.MutableRefObject<HTMLElement | null> = React.createRef();
    private _updateAnchorRef = () => {
        this._anchorRef.current = ReactDOM.findDOMNode(this) as HTMLElement;
    };
    render(): React.ReactNode {
        return this.props.render({
            updateAnchorRef: this._updateAnchorRef,
            anchorRef: this._anchorRef,
        });
    }
}
