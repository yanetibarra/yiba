import { useSolPlaygroundTuningContext } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { type BaseIconProps, BaseIcon } from "asana/web/ui/icons/base_icon/base_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface IconProps extends BaseIconProps {
    key?: string;
    size?: IconSize;
    kind?: IconKind;
    fill?: string;
    children?: React.ReactElement;
}
export type IconSize = "small" | "large";
export type IconKind = "regular";
export type IconType = React.FC<IconProps>;
export const VIEW_BOX = "0 0 32 32";
export function defineIcon(iconClassName: string, path: string, declutterPath?: string): IconType {
    const Icon: IconType = React.memo(({ className, size, fill, children, ...domProps }) => {
        const maybeSolTuningContext = useSolPlaygroundTuningContext();
        return (<BaseIcon data-testid={iconClassName} {...domProps} className={withHighlightSol(cx({
                [`Icon--${size}`]: !!size,
            }, "Icon", className, iconClassName))} viewBox={VIEW_BOX}>
                {children}
                {maybeSolTuningContext?.declutterIcons && declutterPath ? (<path d={declutterPath} fill={fill}/>) : (<path d={path} fill={fill}/>)}
            </BaseIcon>);
    });
    Icon.displayName = iconClassName;
    return Icon;
}
