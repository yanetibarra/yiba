import type { ExecutionContextErrorMetadata, ErrorMetadata, } from "luna/web/error_reporting/error_types";
import type { AssertJSONCompatible } from "luna/web/tsutil/json_serializable";
import type { ProductFeature } from "tools/entities/code/typescript";
export interface ExecutionContextStackFrame extends ErrorMetadata, ExecutionContextMetadata {
    extra_messages?: string[];
}
type ExecutionContextStackFrameMustBeSerializable = AssertJSONCompatible<ExecutionContextStackFrame>;
export interface ExecutionContextMetadata extends ExecutionContextErrorMetadata {
    context_identifier?: string;
    mark_exceptions_as_non_critical?: boolean;
    session_id?: string;
    feature?: ProductFeature;
}
