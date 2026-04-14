import { type AlertBaseOptions, type AlertBaseProps, useAlertBase, } from "asana/web/ui/a11y/alert_base";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { Types, TypesHook } from "asana/web/ui/base/types";
export interface ToastBaseOptions extends AlertBaseOptions {
}
export const useToastBase: TypesHook<ToastBaseOptions> = createHook<ToastBaseOptions>(domProps => {
    const alertBaseProps = useAlertBase(domProps);
    return {
        tabIndex: -1,
        ...alertBaseProps,
    };
});
export interface ToastBaseProps extends AlertBaseProps {
}
export const ToastBase: Types<ToastBaseOptions> = createComponent<ToastBaseOptions>(props => {
    const htmlProps = useToastBase(props);
    return <Base {...htmlProps}/>;
});
ToastBase.displayName = "ToastBase";
