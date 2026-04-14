import { useSolPlaygroundTuningContext } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { type BaseIconProps, BaseIcon } from "asana/web/ui/icons/base_icon/base_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface MiniIconProps extends BaseIconProps {
    key?: string;
    size?: MiniIconSize;
    kind?: MiniIconKind;
    fill?: string;
    children?: React.ReactElement;
}
export type MiniIconSize = "small" | "large";
export type MiniIconKind = "mini";
export type MiniIconType = React.FC<MiniIconProps>;
export const VIEW_BOX = "0 0 24 24";
export function defineMiniIcon(iconClassName: string, path: string, declutterPath?: string): MiniIconType {
    const MiniIcon: MiniIconType = React.memo(({ className, size, fill, children, ...domProps }) => {
        const maybeSolTuningContext = useSolPlaygroundTuningContext();
        return (<BaseIcon data-testid={iconClassName} {...domProps} className={withHighlightSol(cx({
                [`MiniIcon--${size}`]: !!size,
            }, "MiniIcon", className, iconClassName))} viewBox={VIEW_BOX}>
                    {children}
                    {maybeSolTuningContext?.declutterIcons && declutterPath ? (<path d={declutterPath} fill={fill}/>) : (<path d={path} fill={fill}/>)}
                </BaseIcon>);
    });
    MiniIcon.displayName = iconClassName;
    return MiniIcon;
}
