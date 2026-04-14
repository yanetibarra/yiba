import type ErrorNotificationService from "luna/web/error_reporting/error_notification_service";

function create(): ErrorNotificationService {
    return {
        panic(nameForGrouping: string): never {
            throw new Error(nameForGrouping);
        },
        recordInfo(_nameForGrouping: string): void {},
        recordWarning(_nameForGrouping: string): void {},
        reportExecutionContextActivity(_contextIdentifier: string): void {},
    };
}

export { create };
