import type UiServiceSet from "asana/web/service_sets/ui_service_set";
export const MAX_LENGTH_FOR_MULTPLE_OBJECTS_PER_MESSAGE = 20;
export const MAX_LENGTH_FOR_SINGLE_OBJECT_PER_MESSAGE = 40;
export type MaxLength = typeof MAX_LENGTH_FOR_MULTPLE_OBJECTS_PER_MESSAGE | typeof MAX_LENGTH_FOR_SINGLE_OBJECT_PER_MESSAGE;
export const truncateSingleObjectInTranslation = (message: string, services: UiServiceSet): string => {
    return truncateToastMessage(message, MAX_LENGTH_FOR_SINGLE_OBJECT_PER_MESSAGE);
};
export const truncateOneOfManyObjectsInTranslation = (message: string, services: UiServiceSet): string => {
    return truncateToastMessage(message, MAX_LENGTH_FOR_MULTPLE_OBJECTS_PER_MESSAGE);
};
const truncateToastMessage = (message: string, maxLength: MaxLength): string => {
    return message.length > maxLength ? `${message.slice(0, maxLength).trimEnd()}...` : message;
};
