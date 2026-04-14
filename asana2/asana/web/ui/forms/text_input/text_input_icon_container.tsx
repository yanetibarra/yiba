import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface TextInputIconContainerProps {
    className?: string;
    children: React.ReactElement<{
        className?: string;
    }> | ((className: string) => React.ReactElement);
    leftIcon?: React.ReactElement<{
        className?: string;
    }> | null;
    rightIcon?: React.ReactElement<{
        className?: string;
    }> | null;
    rightSecondaryIcon?: React.ReactElement<{
        className?: string;
    }> | null;
}
export const TextInputIconContainer: React.FC<TextInputIconContainerProps> = (props: TextInputIconContainerProps) => {
    const hasTwoRightIcons = !!props.rightIcon && !!props.rightSecondaryIcon;
    const inputClassNames = cx({
        "TextInputIconContainer-input--containsLeftIcon": !!props.leftIcon,
        "TextInputIconContainer-input--containsTwoRightIcons": !!(props.rightIcon && props.rightSecondaryIcon),
    }, "TextInputIconContainer-input");
    const children = typeof props.children === "function"
        ? props.children(inputClassNames)
        : React.cloneElement(props.children, {
            className: cx(props.children.props.className, inputClassNames),
        });
    return (<div className={cx("TextInputIconContainer", props.className)}>
            {props.leftIcon ? (<div className={cx("TextInputIconContainer-iconContainer", "TextInputIconContainer-leftIconContainer")}>
                    <div className="TextInputIconContainer-icon">{props.leftIcon}</div>
                </div>) : null}
            {children}
            {props.rightIcon || props.rightSecondaryIcon ? (<div className={cx("TextInputIconContainer-iconContainer", "TextInputIconContainer-rightIconContainer", {
                "TextInputIconContainer-rightIconContainer-withTwoIcons": hasTwoRightIcons,
            })}>
                    {props.rightSecondaryIcon ? (<div className="TextInputIconContainer-icon">
                            {props.rightSecondaryIcon}
                        </div>) : null}
                    {props.rightIcon ? (<div className="TextInputIconContainer-icon">{props.rightIcon}</div>) : null}
                </div>) : null}
        </div>);
};
TextInputIconContainer.displayName = "TextInputIconContainer";
