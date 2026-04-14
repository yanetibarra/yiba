import type DynamicImportsService from "asana/web/services/dynamic_imports/dynamic_imports_service";
import type ErrorNotificationService from "luna/web/error_reporting/error_notification_service";
import type SubscriptionManager from "luna/web/tsutil/subscription_manager";
import type * as React from "react";
export interface InjectedProps {
    onHide: () => void;
}
export interface ModalArgs {
    componentNameForLogging: string;
    renderModal: (injectedProps: InjectedProps) => React.ReactElement<{}>;
    isCelebration?: boolean;
}
export type DeferredModalComponentTypes<ComponentProps, ComponentName extends string> = Record<ComponentName, React.ComponentType<ComponentProps>>;
export interface DeferredModalArgs<T> {
    componentNameForLogging: string;
    renderModalFromDeferredCode: (injectedProps: InjectedProps, deferredCode: T) => React.ReactElement<{}>;
    isCelebration?: boolean;
    services: {
        dynamicImports: DynamicImportsService;
        errorNotification: ErrorNotificationService;
    };
}
interface ModalService {
    showImmediatelyLoadedModal(modalArgs: ModalArgs): void;
    showModalFromDeferredCode<T extends {}>(deferredModalArgs: DeferredModalArgs<T>): void;
    closeTopModal(): void;
    clearModals(): void;
    isAnyModalActive(): SubscriptionManager<boolean>;
    getActiveModalsForLogging(): string[];
}
export type { ModalService as default };
