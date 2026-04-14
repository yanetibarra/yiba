import type { RAndDOrg, GroupOfGroups } from "tools/entities/code/typescript/entities";
import { RAndDOrgRegistry, GroupOfGroupsRegistry } from "tools/entities/code/typescript/entities";
function createRAndDOrgWithGetters(data: Omit<RAndDOrg, "groupsOfGroups">): RAndDOrg {
    const instance = data as RAndDOrg;
    Object.defineProperty(instance, "groupsOfGroups", {
        get(): GroupOfGroups[] {
            return GroupOfGroupsRegistry.values().filter(item => item.orgId === this.id);
        },
        enumerable: true,
        configurable: true,
    });
    Object.defineProperty(instance, "toJSON", {
        value: function () {
            return {
                description: this.description,
                id: this.id,
                name: this.name,
            };
        },
        enumerable: false,
        configurable: true,
    });
    return instance;
}
export type RAndDOrgsType = {
    readonly AsanaRAndD: RAndDOrg;
};
export const RAndDOrgs: RAndDOrgsType = {
    AsanaRAndD: createRAndDOrgWithGetters({
        description: "What is says",
        id: 1,
        name: "Asana R&D",
    }),
} as const;
RAndDOrgRegistry.register(1, RAndDOrgs.AsanaRAndD);
