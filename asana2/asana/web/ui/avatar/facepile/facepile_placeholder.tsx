import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export enum FacepilePlaceholderSize {
    Small,
    Medium,
    Large,
    XLarge
}
export interface FacepilePlaceholderProps {
    className?: string;
    numUsers: number;
    size: FacepilePlaceholderSize;
}
export class FacepilePlaceholder extends PureComponent<FacepilePlaceholderProps, {}> {
    static readonly displayName = "FacepilePlaceholder";
    render(): React.ReactNode {
        return (<div className={cx("FacepilePlaceholder", this.props.className)}>
                {this._renderAvatars(this.props.numUsers)}
            </div>);
    }
    private _renderAvatar() {
        return (<div className={cx("FacepilePlaceholder-avatar--" +
                FacepilePlaceholderSize[this.props.size]!.toLowerCase(), "FacepilePlaceholder-compact")}/>);
    }
    private _renderAvatars(numUsers: number) {
        const avatars = [];
        for (let i = 0; i < numUsers; i++) {
            avatars.push(this._renderAvatar());
        }
        return <>{avatars}</>;
    }
}
