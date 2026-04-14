import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesHook, TypesOptions, TypesProps } from "asana/web/ui/base/types";
import { useNavBase } from "asana/web/ui/navs/nav_base";
const defaultElement = "nav";
type DefaultElement = typeof defaultElement;
export interface BreadcrumbBaseOptions<T extends TypesAs = DefaultElement> extends TypesOptions<T> {
    services: UiServiceSet;
}
export type BreadcrumbBaseProps<T extends TypesAs = DefaultElement> = TypesProps<BreadcrumbBaseOptions<T>>;
export const useBreadcrumbBase: TypesHook<BreadcrumbBaseOptions> = createHook<BreadcrumbBaseOptions>(({ services, ...domProps }) => {
    const { tx } = services.localization;
    return useNavBase({ "aria-label": tx("Breadcrumb [noun]"), services, ...domProps });
});
export const BreadcrumbBase: Types<BreadcrumbBaseOptions> = createComponent<BreadcrumbBaseOptions>(props => {
    const htmlProps = useBreadcrumbBase(props);
    return <Base as={defaultElement} {...htmlProps}/>;
});
BreadcrumbBase.displayName = "BreadcrumbBase";
