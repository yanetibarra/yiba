import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesOptions, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
type DefaultElement = "div";
export interface ToastThemeablePresentationOptions<T extends TypesAs = DefaultElement> extends TypesOptions<T> {
    className?: string;
    services: UiServiceSet;
    children: React.ReactNode;
}
export type ToastThemeablePresentationProps<T extends TypesAs = DefaultElement> = TypesProps<ToastThemeablePresentationOptions<T>>;
export const ToastThemeablePresentation: Types<ToastThemeablePresentationOptions<"div">> = createComponent<ToastThemeablePresentationOptions>(({ className, children, services, ...rest }) => {
    return (<div className={withHighlightSol(cx("ToastThemeablePresentation", className), {
            type: "buildingBlock",
        })} {...rest}>
                    <div className="ToastThemeablePresentation-contents">{children}</div>
                </div>);
});
ToastThemeablePresentation.displayName = "ToastThemeablePresentation";
