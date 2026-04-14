import type { DeprecatedMenuItemProps } from "asana/web/ui/dropdown/deprecated/menu/deprecated_menu";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export interface DeprecatedSeparatorProps extends DeprecatedMenuItemProps {
}
export class DeprecatedSeparator extends PureComponent<DeprecatedSeparatorProps, {}> {
    static readonly displayName = "DeprecatedSeparator";
    render(): React.ReactNode {
        return <div className="DeprecatedSeparator"/>;
    }
}
