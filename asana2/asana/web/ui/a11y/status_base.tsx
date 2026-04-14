import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
type DefaultElement = "div";
export interface StatusBaseOptions<T extends TypesAs = DefaultElement> extends TypesOptions<T> {
}
export type StatusBaseProps<T extends TypesAs = DefaultElement> = TypesProps<StatusBaseOptions<T>>;
export const useStatusBase: TypesHook<StatusBaseOptions> = createHook<StatusBaseOptions>(domProps => {
    return {
        role: "status",
        ...domProps,
    };
});
export const StatusBase: Types<StatusBaseOptions> = createComponent<StatusBaseOptions>(props => {
    const htmlProps = useStatusBase(props);
    return <Base {...htmlProps}/>;
});
StatusBase.displayName = "StatusBase";
