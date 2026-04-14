import type { ReactNode } from "react";
export enum DictionaryEntryType {
    None = 0,
    Param = 1,
    Tag = 2
}
export type MessageWithPluralization = Record<string, string>;
export type Message = string | MessageWithPluralization;
export type VariantsDictionary = Record<string, Message> & {
    _default: Message;
};
export type DictionaryMessageWithVariants = {
    variants: VariantsDictionary;
};
export type DictionaryMessage = DictionaryMessageWithVariants | Message;
export type DictionaryEntry = [
    type: DictionaryEntryType,
    message: DictionaryMessage
] | [
    type: DictionaryEntryType,
    message: DictionaryMessage,
    englishFallback: boolean
] | [
    type: DictionaryEntryType,
    message: DictionaryMessage,
    englishFallback: boolean,
    deprecated: boolean
];
export interface AnnotatedDictionaryEntry {
    value: DictionaryMessage;
    params: {};
    tagged: boolean;
    english_fallback: boolean;
    deprecated: boolean;
}
export type SimpleMessageParameterValue = string | number;
export type MessageParameterValue = SimpleMessageParameterValue | ReactNode | ((s: string) => ReactNode);
export type SimpleMessageParameterSet = Record<string, SimpleMessageParameterValue>;
export type PermissiveMessageParameterSet = Record<string, any>;
export type PermissiveMessageParameterSetWithVariant = PermissiveMessageParameterSet & {
    variant: string;
};
export type TranslationDictionary = Record<string, DictionaryEntry>;
export type AnnotatedTranslationDictionary = Record<string, AnnotatedDictionaryEntry>;
