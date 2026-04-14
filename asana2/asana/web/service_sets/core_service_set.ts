import type ChronometerService from "asana/web/services/chronometer/chronometer_service";
import type ExperimentsService from "asana/web/services/experiments_service/experiments_service";
import type LocalizationService from "asana/web/services/localization/localization_service";
import type LoggingService from "asana/web/services/logging/logging_service";
import type ProductLimitsService from "asana/web/services/product_limits/product_limits_service";
import type UrlService from "asana/web/services/url/url_service";
import type ErrorNotificationService from "luna/web/error_reporting/error_notification_service";
type CoreServiceSet = {
    chronometer: ChronometerService;
    errorNotification: ErrorNotificationService;
    experiments: ExperimentsService;
    localization: LocalizationService;
    logger: LoggingService;
    productLimits: ProductLimitsService;
    urlService: UrlService;
};
export type { CoreServiceSet as default };
