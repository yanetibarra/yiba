import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
export const ScreenReaderOnly: Types<ScreenReaderOnlyOptions> = createComponent<ScreenReaderOnlyOptions>(props => {
    const htmlProps = useScreenReaderOnly(props);
    return <Base {...htmlProps} as={props.as ?? "div"}/>;
});
type DefaultElement = "div";
export const useScreenReaderOnly: TypesHook<ScreenReaderOnlyOptions> = createHook<ScreenReaderOnlyOptions>(props => {
    return {
        ...props,
        className: "ScreenReaderOnly",
    };
});
ScreenReaderOnly.displayName = "ScreenReaderOnly";
export type ScreenReaderOnlyOptions<T extends TypesAs = DefaultElement> = TypesOptions<T> & {
    className?: never;
};
export type ScreenReaderOnlyProps<T extends TypesAs = DefaultElement> = TypesProps<ScreenReaderOnlyOptions<T>>;
