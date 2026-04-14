import type ExperimentsService from "asana/web/services/experiments_service/experiments_service";
import { DefaultLocale, Locale, type SupportedLocale, SupportedLocales, } from "asana/web/util/i18n/locale";
import * as Maybe from "luna/web/tsutil/maybe";
export interface Experiments {
    enabled(name: string, logEnrollment: boolean): boolean;
}
function isLocaleSelectable(locale: SupportedLocale, experiments: ExperimentsService, currentLocale?: string) {
    if (experiments.enabled("i18n_dogfooding", { log_enrollment: false })) {
        return true;
    }
    else if (getLanguageConfiguration(locale).isPublic) {
        return true;
    }
    else if (getLanguageConfiguration(locale).isSelectableForUsersWithBetaLanguages &&
        experiments.enabled("i18n_beta_languages", { log_enrollment: false })) {
        return true;
    }
    else if (locale === currentLocale) {
        return true;
    }
    return false;
}
export function selectableLocales(experiments: ExperimentsService, currentLocale?: string): SupportedLocale[] {
    const supportedLocaleKeys: SupportedLocale[] = Object.keys(SupportedLocales) as SupportedLocale[];
    return supportedLocaleKeys.filter((supportedLocale: SupportedLocale) => {
        return isLocaleSelectable(supportedLocale, experiments, currentLocale);
    });
}
export type LanguageConfigurationValues = {
    englishName: string;
    displayName: string;
    feedbackLink: string;
    isPublic: boolean;
    isSupportedBySoyTemplates: boolean;
    isSelectableForUsersWithBetaLanguages: boolean;
    shouldDisplayBetaTopbarWhenSelected: boolean;
    shouldDisplayBetaBadge: boolean;
    shouldDisplayInternalBadge: boolean;
    hasInstantTranslations: boolean;
    displayFeedbackLink: boolean;
    grammaticalListSeparator: string;
    sentenceTerminator: string;
    isTransferableToInvitedUsers: boolean;
    hasLocalizedTermsOfService: boolean;
    languageCodeForWistiaCaptions: string | null | undefined;
    syncPreferenceToMarketingSite: boolean;
    hasGenderedPronouns: boolean;
};
export const LanguageConfigurations: Record<SupportedLocale, LanguageConfigurationValues> = {
    en: {
        englishName: "English",
        displayName: SupportedLocales.en,
        feedbackLink: "https://app.asana.com/0/346162350700782/list",
        isPublic: true,
        isSupportedBySoyTemplates: true,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: false,
        hasInstantTranslations: true,
        displayFeedbackLink: false,
        grammaticalListSeparator: ", ",
        sentenceTerminator: ".",
        isTransferableToInvitedUsers: true,
        hasLocalizedTermsOfService: true,
        languageCodeForWistiaCaptions: "eng",
        syncPreferenceToMarketingSite: true,
        hasGenderedPronouns: true,
    },
    de: {
        englishName: "German",
        displayName: SupportedLocales.de,
        feedbackLink: "https://asanaops.wufoo.com/forms/z33k94k19pftpy/",
        isPublic: true,
        isSupportedBySoyTemplates: true,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: false,
        hasInstantTranslations: false,
        displayFeedbackLink: false,
        grammaticalListSeparator: ", ",
        sentenceTerminator: ".",
        isTransferableToInvitedUsers: true,
        hasLocalizedTermsOfService: true,
        languageCodeForWistiaCaptions: "ger",
        syncPreferenceToMarketingSite: true,
        hasGenderedPronouns: true,
    },
    fr: {
        englishName: "French",
        displayName: SupportedLocales.fr,
        feedbackLink: "https://asanaops.wufoo.com/forms/zgrvyiw16y33q7/",
        isPublic: true,
        isSupportedBySoyTemplates: true,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: false,
        hasInstantTranslations: false,
        displayFeedbackLink: false,
        grammaticalListSeparator: ", ",
        sentenceTerminator: ".",
        isTransferableToInvitedUsers: true,
        hasLocalizedTermsOfService: true,
        languageCodeForWistiaCaptions: "fre",
        syncPreferenceToMarketingSite: true,
        hasGenderedPronouns: true,
    },
    es: {
        englishName: "Spanish",
        displayName: SupportedLocales.es,
        feedbackLink: "https://asanaops.wufoo.com/forms/comentarios-sobre-la-versian-beta-en-espaaol/",
        isPublic: true,
        isSupportedBySoyTemplates: true,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: false,
        hasInstantTranslations: false,
        displayFeedbackLink: false,
        grammaticalListSeparator: ", ",
        sentenceTerminator: ".",
        isTransferableToInvitedUsers: true,
        hasLocalizedTermsOfService: true,
        languageCodeForWistiaCaptions: "spa",
        syncPreferenceToMarketingSite: true,
        hasGenderedPronouns: true,
    },
    pt: {
        englishName: "Portuguese",
        displayName: SupportedLocales.pt,
        feedbackLink: "https://asanaops.wufoo.com/forms/comentarios-para-a-versao-beta-em-portuguas/",
        isPublic: true,
        isSupportedBySoyTemplates: true,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: false,
        hasInstantTranslations: false,
        displayFeedbackLink: false,
        grammaticalListSeparator: ", ",
        sentenceTerminator: ".",
        isTransferableToInvitedUsers: true,
        hasLocalizedTermsOfService: true,
        languageCodeForWistiaCaptions: "por",
        syncPreferenceToMarketingSite: true,
        hasGenderedPronouns: true,
    },
    ja: {
        englishName: "Japanese",
        displayName: SupportedLocales.ja,
        feedbackLink: "https://asanaops.wufoo.com/forms/m1s3huop0ihbhi7/",
        isPublic: true,
        isSupportedBySoyTemplates: true,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: false,
        hasInstantTranslations: false,
        displayFeedbackLink: false,
        grammaticalListSeparator: "、",
        sentenceTerminator: "。",
        isTransferableToInvitedUsers: true,
        hasLocalizedTermsOfService: true,
        languageCodeForWistiaCaptions: "jpn",
        syncPreferenceToMarketingSite: true,
        hasGenderedPronouns: false,
    },
    zh: {
        englishName: "Traditional Chinese",
        displayName: SupportedLocales.zh,
        feedbackLink: "https://form.asana.com/?k=pjPU1EPH8o9dqTCxlAhwSg&d=15793206719",
        isPublic: true,
        isSupportedBySoyTemplates: true,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: false,
        hasInstantTranslations: false,
        displayFeedbackLink: false,
        grammaticalListSeparator: "，",
        sentenceTerminator: "。",
        isTransferableToInvitedUsers: true,
        hasLocalizedTermsOfService: false,
        languageCodeForWistiaCaptions: "zho",
        syncPreferenceToMarketingSite: true,
        hasGenderedPronouns: false,
    },
    id: {
        englishName: "Bahasa Indonesia",
        displayName: SupportedLocales.id,
        feedbackLink: "https://form.asana.com/?k=pjPU1EPH8o9dqTCxlAhwSg&d=15793206719",
        isPublic: true,
        isSupportedBySoyTemplates: true,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: false,
        hasInstantTranslations: false,
        displayFeedbackLink: false,
        grammaticalListSeparator: ", ",
        sentenceTerminator: ".",
        isTransferableToInvitedUsers: true,
        hasLocalizedTermsOfService: false,
        languageCodeForWistiaCaptions: "idn",
        syncPreferenceToMarketingSite: true,
        hasGenderedPronouns: false,
    },
    it: {
        englishName: "Italian",
        displayName: SupportedLocales.it,
        feedbackLink: "https://form.asana.com/?k=pjPU1EPH8o9dqTCxlAhwSg&d=15793206719",
        isPublic: true,
        isSupportedBySoyTemplates: true,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: false,
        hasInstantTranslations: false,
        displayFeedbackLink: false,
        grammaticalListSeparator: ", ",
        sentenceTerminator: ".",
        isTransferableToInvitedUsers: true,
        hasLocalizedTermsOfService: false,
        languageCodeForWistiaCaptions: "ita",
        syncPreferenceToMarketingSite: true,
        hasGenderedPronouns: true,
    },
    ko: {
        englishName: "Korean",
        displayName: SupportedLocales.ko,
        feedbackLink: "https://form.asana.com/?k=pjPU1EPH8o9dqTCxlAhwSg&d=15793206719",
        isPublic: true,
        isSupportedBySoyTemplates: true,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: false,
        hasInstantTranslations: false,
        displayFeedbackLink: false,
        grammaticalListSeparator: ", ",
        sentenceTerminator: ".",
        isTransferableToInvitedUsers: true,
        hasLocalizedTermsOfService: false,
        languageCodeForWistiaCaptions: "kor",
        syncPreferenceToMarketingSite: true,
        hasGenderedPronouns: false,
    },
    nl: {
        englishName: "Dutch",
        displayName: SupportedLocales.nl,
        feedbackLink: "https://form.asana.com/?k=pjPU1EPH8o9dqTCxlAhwSg&d=15793206719",
        isPublic: true,
        isSupportedBySoyTemplates: false,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: false,
        hasInstantTranslations: false,
        displayFeedbackLink: false,
        grammaticalListSeparator: ", ",
        sentenceTerminator: ".",
        isTransferableToInvitedUsers: true,
        hasLocalizedTermsOfService: true,
        languageCodeForWistiaCaptions: "nld",
        syncPreferenceToMarketingSite: true,
        hasGenderedPronouns: true,
    },
    pl: {
        englishName: "Polish",
        displayName: SupportedLocales.pl,
        feedbackLink: "https://form.asana.com/?k=pjPU1EPH8o9dqTCxlAhwSg&d=15793206719",
        isPublic: true,
        isSupportedBySoyTemplates: true,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: false,
        hasInstantTranslations: false,
        displayFeedbackLink: false,
        grammaticalListSeparator: ", ",
        sentenceTerminator: ".",
        isTransferableToInvitedUsers: true,
        hasLocalizedTermsOfService: false,
        languageCodeForWistiaCaptions: "pol",
        syncPreferenceToMarketingSite: true,
        hasGenderedPronouns: true,
    },
    ru: {
        englishName: "Russian",
        displayName: SupportedLocales.ru,
        feedbackLink: "https://form.asana.com/?k=pjPU1EPH8o9dqTCxlAhwSg&d=15793206719",
        isPublic: true,
        isSupportedBySoyTemplates: true,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: false,
        hasInstantTranslations: false,
        displayFeedbackLink: false,
        grammaticalListSeparator: ", ",
        sentenceTerminator: ".",
        isTransferableToInvitedUsers: true,
        hasLocalizedTermsOfService: false,
        languageCodeForWistiaCaptions: "rus",
        syncPreferenceToMarketingSite: true,
        hasGenderedPronouns: true,
    },
    sv: {
        englishName: "Swedish",
        displayName: SupportedLocales.sv,
        feedbackLink: "https://form.asana.com/?k=pjPU1EPH8o9dqTCxlAhwSg&d=15793206719",
        isPublic: true,
        isSupportedBySoyTemplates: true,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: false,
        hasInstantTranslations: false,
        displayFeedbackLink: false,
        grammaticalListSeparator: ", ",
        sentenceTerminator: ".",
        isTransferableToInvitedUsers: true,
        hasLocalizedTermsOfService: false,
        languageCodeForWistiaCaptions: "swe",
        syncPreferenceToMarketingSite: true,
        hasGenderedPronouns: true,
    },
    "x-asana-accents": {
        englishName: SupportedLocales["x-asana-accents"],
        displayName: SupportedLocales["x-asana-accents"],
        feedbackLink: "https://app.asana.com/0/346162350700782/list",
        isPublic: false,
        isSupportedBySoyTemplates: false,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: true,
        hasInstantTranslations: true,
        displayFeedbackLink: false,
        grammaticalListSeparator: ", ",
        sentenceTerminator: ".",
        isTransferableToInvitedUsers: false,
        hasLocalizedTermsOfService: false,
        languageCodeForWistiaCaptions: null,
        syncPreferenceToMarketingSite: false,
        hasGenderedPronouns: true,
    },
    "x-asana-ui-expansion": {
        englishName: SupportedLocales["x-asana-ui-expansion"],
        displayName: SupportedLocales["x-asana-ui-expansion"],
        feedbackLink: "https://app.asana.com/0/346162350700782/list",
        isPublic: false,
        isSupportedBySoyTemplates: false,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: true,
        hasInstantTranslations: true,
        displayFeedbackLink: false,
        grammaticalListSeparator: ", ",
        sentenceTerminator: ".",
        isTransferableToInvitedUsers: false,
        hasLocalizedTermsOfService: false,
        languageCodeForWistiaCaptions: null,
        syncPreferenceToMarketingSite: false,
        hasGenderedPronouns: true,
    },
    "x-asana-attribution": {
        englishName: SupportedLocales["x-asana-attribution"],
        displayName: SupportedLocales["x-asana-attribution"],
        feedbackLink: "https://app.asana.com/0/346162350700782/list",
        isPublic: false,
        isSupportedBySoyTemplates: false,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: true,
        hasInstantTranslations: true,
        displayFeedbackLink: false,
        grammaticalListSeparator: ", ",
        sentenceTerminator: ".",
        isTransferableToInvitedUsers: false,
        hasLocalizedTermsOfService: false,
        languageCodeForWistiaCaptions: null,
        syncPreferenceToMarketingSite: false,
        hasGenderedPronouns: true,
    },
    ai: {
        englishName: SupportedLocales.ai,
        displayName: SupportedLocales.ai,
        feedbackLink: "https://app.asana.com/0/346162350700782/list",
        isPublic: false,
        isSupportedBySoyTemplates: false,
        isSelectableForUsersWithBetaLanguages: false,
        shouldDisplayBetaTopbarWhenSelected: false,
        shouldDisplayBetaBadge: false,
        shouldDisplayInternalBadge: true,
        hasInstantTranslations: false,
        displayFeedbackLink: false,
        grammaticalListSeparator: ", ",
        sentenceTerminator: ".",
        isTransferableToInvitedUsers: false,
        hasLocalizedTermsOfService: false,
        languageCodeForWistiaCaptions: null,
        syncPreferenceToMarketingSite: false,
        hasGenderedPronouns: true,
    },
};
export type LanguageConfiguration = keyof typeof LanguageConfigurations;
export function getLanguageConfiguration(locale: string): LanguageConfigurationValues {
    if (Locale.isSupportedLocale(locale)) {
        return LanguageConfigurations[locale];
    }
    else {
        return LanguageConfigurations[DefaultLocale];
    }
}
export function hasLanguageConfiguration(locale: string): boolean {
    return locale in LanguageConfigurations;
}
export function baseLanguageFromLocaleString(locale: string): string | null | undefined {
    const components = locale.split("-");
    return components.length >= 1 ? components[0] : null;
}
export function languageCodeForWistiaCaptionsOrDefault(locale: string): string {
    return (getLanguageConfiguration(locale).languageCodeForWistiaCaptions ??
        Maybe.valueOrThrow(getLanguageConfiguration(DefaultLocale).languageCodeForWistiaCaptions, "Maybe.valueOrThrow encountered NONE value for getLanguageConfiguration(DefaultLocale).languageCodeForWistiaCaptions in locale_helpers"));
}
