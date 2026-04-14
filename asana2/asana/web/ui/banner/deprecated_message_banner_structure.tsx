import type { IconProps } from "asana/web/ui/icons/icon";
import type { MiniIconProps } from "asana/web/ui/icons/mini_icon";
import cx from "asana/web/ui/util/class_names";
import React from "react";
interface BaseProps {
    className?: string;
    message: string | React.ReactNode;
    button?: React.ReactElement;
}
interface SmallProps extends BaseProps {
    size: "small";
    icon?: never;
    miniIcon?: React.ReactElement<MiniIconProps>;
}
interface MediumProps extends BaseProps {
    size: "medium";
    icon?: React.ReactElement<IconProps>;
    miniIcon?: never;
}
export type DeprecatedMessageBannerStructureProps = SmallProps | MediumProps;
export const DeprecatedMessageBannerStructure: React.FC<DeprecatedMessageBannerStructureProps> = ({ className, message, button, size, icon, miniIcon, }: DeprecatedMessageBannerStructureProps) => {
    const sizeOrFallback = size ?? "medium";
    const sizeAwareIcon = sizeOrFallback === "medium" ? icon : miniIcon;
    return (<div className={cx(`DeprecatedMessageBannerStructure--${sizeOrFallback}`, "DeprecatedMessageBannerStructure", className)}>
            <span className="DeprecatedMessageBannerStructure-leftContents">
                {sizeAwareIcon && (<div className="DeprecatedMessageBannerStructure-icon">{sizeAwareIcon}</div>)}

                <div className="DeprecatedMessageBannerStructure-message">
                    {typeof message === "string" ? <span>{message}</span> : message}
                </div>
            </span>
            {button && <div className="DeprecatedMessageBannerStructure-button">{button}</div>}
        </div>);
};
DeprecatedMessageBannerStructure.displayName = "DeprecatedMessageBannerStructure";
