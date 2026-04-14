import type { PermissiveMessageParameterSet, SimpleMessageParameterSet, } from "asana/internationalization/translations/dictionary_types";
import type { Locale } from "asana/web/util/i18n/locale";
import type { LanguageConfigurationValues } from "asana/web/util/i18n_helpers/locale_helpers";
import type { ReactElement } from "react";
export type TxFragment = ReactElement;
export type TxNode = string | TxFragment;
export interface LocalizationServiceMock extends LocalizationService {
    setLocale(locale: string | null): void;
}
interface LocalizationService {
    config: LanguageConfigurationValues;
    localeNonReactive(): Locale;
    tx(key: string, messageParameters?: SimpleMessageParameterSet, options?: {
        richText?: boolean;
    }): string;
    tx(key: string, messageParameters: PermissiveMessageParameterSet): TxFragment;
}
export type { LocalizationService as default };
