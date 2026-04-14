import { concatenateIds } from "asana/web/ui/util/ids";
import * as UniqueId from "asana/web/ui/util/unique_id";
export type UseFormLabelReturn = ReturnType<typeof useFormLabel>;
export type FormLabelAttributes = UseFormLabelReturn["labelProps"];
export type FormLabelInputAttributes = UseFormLabelReturn["inputProps"];
export const useFormLabel = () => {
    const labelId = UniqueId.useUniqueId();
    const formControlId = UniqueId.useUniqueId();
    return {
        labelProps: {
            id: labelId,
            htmlFor: formControlId,
        },
        inputProps: {
            "aria-labelledby": concatenateIds(formControlId, labelId),
            id: formControlId,
        },
    };
};
