import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Size } from "asana/web/ui/avatar/facepile/constants/facepile_constants";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { formatCompactNumber } from "asana/web/util/i18n/helpers/number_format_helpers";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type CountAvatarSize = "xsmall" | "small" | "medium" | "large" | "xlarge" | "huge" | "mega" | "xmega";
export const enumSizeAsCountAvatarSize = (size: Size): CountAvatarSize => {
    switch (size) {
        case Size.XSmall:
            return "xsmall";
        case Size.Small:
            return "small";
        case Size.Medium:
            return "medium";
        case Size.Large:
            return "large";
        case Size.XLarge:
            return "xlarge";
        case Size.Huge:
            return "huge";
        case Size.Mega:
            return "mega";
        case Size.XMega:
            return "xmega";
    }
};
export interface CountAvatarProps {
    className?: string;
    totalCount: number;
    maxCount?: number;
    alreadyShownCount?: number;
    isInverse?: boolean;
    size?: CountAvatarSize;
    services: UiServiceSet;
}
export const CountAvatar: React.FC<CountAvatarProps> = pureComponent(({ className, totalCount, maxCount, alreadyShownCount, isInverse, size = "medium", services, }) => {
    const { tx } = services.localization;
    if (alreadyShownCount && totalCount - alreadyShownCount <= 0) {
        services.errorNotification.recordWarning("alreadyShownCount must be lower than the totalCount", {
            metadata: {
                alreadyShownCount: alreadyShownCount.toString(),
                totalCount: totalCount.toString(),
            },
        });
    }
    const count = alreadyShownCount ? totalCount - alreadyShownCount : totalCount;
    const renderCount = () => {
        if (count > 999) {
            const formattedCount = formatCompactNumber(services, count);
            return alreadyShownCount
                ? tx("+{formattedCount}", { formattedCount })
                : formattedCount;
        }
        if (maxCount && count > maxCount) {
            return tx("{count}+", {
                count: maxCount,
            });
        }
        if (alreadyShownCount) {
            return tx("+{count}", {
                count,
            });
        }
        return tx("{count}", {
            count,
        });
    };
    return (<div data-testid="count-avatar" aria-hidden className={withHighlightSol(cx({
            "CountAvatar--standardTheme": !isInverse,
            "CountAvatar--inverseTheme": !!isInverse,
            "CountAvatar--abbreviatedCount": count > 99,
        }, "CountAvatar", `CountAvatar--${size}`, className))}>
                {renderCount()}
            </div>);
});
CountAvatar.displayName = "CountAvatar";
