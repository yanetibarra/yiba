export type LiteralType<T> = T extends string ? string extends T ? never : T : T extends number ? number extends T ? never : T : T extends boolean ? boolean extends T ? never : T : never;
