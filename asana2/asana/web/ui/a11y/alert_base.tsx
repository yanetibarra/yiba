import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
type DefaultElement = "div";
export interface AlertBaseOptions<T extends TypesAs = DefaultElement> extends TypesOptions<T> {
}
export type AlertBaseProps<T extends TypesAs = DefaultElement> = TypesProps<AlertBaseOptions<T>>;
export const useAlertBase: TypesHook<AlertBaseOptions> = createHook<AlertBaseOptions>(domProps => {
    return {
        role: "alert",
        ...domProps,
    };
});
export const AlertBase: Types<AlertBaseOptions> = createComponent<AlertBaseOptions>(props => {
    const htmlProps = useAlertBase(props);
    return <Base {...htmlProps}/>;
});
AlertBase.displayName = "AlertBase";
