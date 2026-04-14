import type { LunaDbClusterConfig } from "luna/server/read/services/cluster_config/cluster_config_lunadb_types";
import type { FunctionizedClusterConfigDataNoOpt } from "luna/server/read/services/cluster_config/cluster_config_lunaserver_types";
import { CollectionConverters, JavaScriptAdapters, } from "luna/server/read/services/graalvm/graalvm";
export type ClusterConfig = LunaDbClusterConfig | FunctionizedClusterConfigDataNoOpt;
const wrapScalaValue = (val: any): any => {
    if (val === undefined ||
        val === null ||
        ["boolean", "number", "bigint", "string"].indexOf(typeof val) !== -1) {
        return val;
    }
    if (typeof val === "function") {
        return new Proxy(val, ClusterConfigFunctionHandler);
    }
    const javaType = JavaScriptAdapters.getTypeName(val) as string;
    if (javaType.startsWith("com.asana")) {
        return new Proxy(val, ClusterConfigObjectHandler);
    }
    else if (javaType.startsWith("scala.collection.immutable.HashMap") ||
        javaType.startsWith("scala.collection.immutable.Map$")) {
        return new Proxy(val, ClusterConfigMapHandler);
    }
    else if (javaType.startsWith("scala.None$") || javaType === "scala.Some") {
        if (val.isEmpty()) {
            return null;
        }
        return wrapScalaValue(val.get());
    }
    else if (javaType.startsWith("scala.collection.immutable.HashSet") ||
        javaType.startsWith("scala.collection.immutable.Set$")) {
        return [...CollectionConverters.asJava(val.toSeq())].map(item => wrapScalaValue(item));
    }
    else if (javaType === "scala.collection.immutable.$colon$colon" ||
        javaType.startsWith("scala.collection.immutable.Nil$") ||
        javaType === "scala.collection.immutable.Vector") {
        return [...CollectionConverters.asJava(val)].map(item => wrapScalaValue(item));
    }
    else if (javaType === "scala.concurrent.duration.FiniteDuration") {
        return val.toSeconds();
    }
    else if (javaType === "scala.math.BigInt") {
        return val.doubleValue();
    }
    else if (javaType.startsWith("scala.Enumeration")) {
        return val.toString();
    }
    else if (javaType.startsWith("org.json4s")) {
        return jvalueToJs(val, javaType);
    }
    throw new Error("Tried to wrap an unhandled object type: " + javaType);
};
function jvalueToJs(val: any, javaType: string): any {
    if (javaType.indexOf("JObject") !== -1) {
        const objList = val.obj?.() ?? val.obj;
        const arr = objList !== undefined && objList !== null
            ? [...CollectionConverters.asJava(objList)]
            : [];
        const out: Record<string, any> = {};
        for (const jfield of arr) {
            const field = jfield as {
                _1?: () => string;
                _2?: () => unknown;
            };
            const k = field._1?.() ?? (jfield as {
                _1?: string;
            })._1;
            const v = field._2?.() ?? (jfield as {
                _2?: unknown;
            })._2;
            if (k !== undefined && k !== null) {
                const vType = v !== undefined && v !== null
                    ? (JavaScriptAdapters.getTypeName(v) as string)
                    : "";
                out[String(k)] = v !== undefined && v !== null ? jvalueToJs(v, vType) : null;
            }
        }
        return out;
    }
    if (javaType.indexOf("JArray") !== -1) {
        const arr = val.arr?.() ?? val.arr;
        const list = arr !== undefined && arr !== null ? [...CollectionConverters.asJava(arr)] : [];
        return list.map((item: any) => jvalueToJs(item, JavaScriptAdapters.getTypeName(item) as string));
    }
    if (javaType.indexOf("JString") !== -1) {
        return val.s?.() ?? val.s ?? "";
    }
    if (javaType.indexOf("JInt") !== -1 || javaType.indexOf("JLong") !== -1) {
        const n = val.num?.() ?? val.num;
        if (n !== undefined && n !== null) {
            if (javaType.indexOf("JLong") !== -1) {
                if (typeof n.toString === "function") {
                    return Number(n.toString());
                }
                if (typeof n.longValue === "function") {
                    const longVal = n.longValue();
                    return typeof longVal === "number" ? longVal : Number(String(longVal));
                }
            }
            return typeof n.intValue === "function" ? n.intValue() : Number(n);
        }
        return 0;
    }
    if (javaType.indexOf("JDouble") !== -1 || javaType.indexOf("JDecimal") !== -1) {
        const n = val.num?.() ?? val.num;
        if (n !== undefined && n !== null) {
            return typeof n.doubleValue === "function" ? n.doubleValue() : Number(n);
        }
        return 0;
    }
    if (javaType.indexOf("JBool") !== -1) {
        return val.value?.() ?? val.value ?? false;
    }
    if (javaType.indexOf("JNull") !== -1 || javaType.indexOf("JNothing") !== -1) {
        return null;
    }
    return undefined;
}
const ClusterConfigMapHandler = {
    get(target: any, prop: any) {
        if (prop === Symbol.toPrimitive) {
            return () => target.toString();
        }
        let ret = target.get(prop);
        if (ret.isEmpty()) {
            ret = undefined;
        }
        else {
            ret = ret.get();
        }
        return () => wrapScalaValue(ret);
    },
    ownKeys(target: any) {
        return [...CollectionConverters.asJava(target.keySet().toSeq())].map(item => (item as string | number).toString());
    },
    getOwnPropertyDescriptor() {
        return { enumerable: true };
    },
};
const ClusterConfigFunctionHandler = {
    get(target: any, prop: any): any {
        if (prop === Symbol.toPrimitive) {
            return () => target.toString();
        }
        else {
            return target.get(prop);
        }
    },
    apply(target: any, thisArg: any, argumentsList: [
    ]): any {
        const ret = Reflect.apply(target, thisArg, argumentsList) as any;
        return wrapScalaValue(ret);
    },
};
const ClusterConfigObjectHandler = {
    get(target: any, prop: any, receiver: any): any {
        if (prop === Symbol.toPrimitive) {
            return () => target.toString();
        }
        const ret = Reflect.get(target, prop, receiver);
        if (typeof ret === "function") {
            return new Proxy(ret, ClusterConfigFunctionHandler);
        }
        else if (typeof ret === "undefined") {
            return ret;
        }
        throw new Error("Got unexpected non-function on a Scala object: " + prop);
    },
};
export function proxyClusterConfig(clusterConfig: ClusterConfig): any {
    return new Proxy(clusterConfig, ClusterConfigObjectHandler);
}
