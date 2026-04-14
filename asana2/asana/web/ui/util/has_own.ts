export function hasOwn<T extends Record<PropertyKey, unknown>>(object: T, property: PropertyKey): property is keyof T {
    return Object.prototype.hasOwnProperty.call(object, property);
}
