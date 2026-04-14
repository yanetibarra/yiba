import type { GroupOfGroups, RAndDOrg, Group } from "tools/entities/code/typescript/entities";
import { GroupOfGroupsRegistry, RAndDOrgRegistry, GroupRegistry, } from "tools/entities/code/typescript/entities";
function createGroupOfGroupsWithGetters(data: Omit<GroupOfGroups, "org" | "groups">): GroupOfGroups {
    const instance = data as GroupOfGroups;
    Object.defineProperty(instance, "org", {
        get(): RAndDOrg | undefined {
            return RAndDOrgRegistry.get(this.orgId!);
        },
        enumerable: true,
        configurable: true,
    });
    Object.defineProperty(instance, "groups", {
        get(): Group[] {
            return GroupRegistry.values().filter(item => item.groupOfGroupsId === this.id);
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
                orgId: this.orgId,
            };
        },
        enumerable: false,
        configurable: true,
    });
    return instance;
}
export type GroupsOfGroupsType = {
    readonly AiAccelerator: GroupOfGroups;
    readonly Align: GroupOfGroups;
    readonly AsanaAi: GroupOfGroups;
    readonly AsanaForDev: GroupOfGroups;
    readonly AsanaForServices: GroupOfGroups;
    readonly AsanaWorkManagement: GroupOfGroups;
    readonly BizData: GroupOfGroups;
    readonly Comms: GroupOfGroups;
    readonly ContentDesign: GroupOfGroups;
    readonly CoreScienceAndInsightsDashData: GroupOfGroups;
    readonly DataDashGrowth: GroupOfGroups;
    readonly DesignSystems: GroupOfGroups;
    readonly DevProductivity: GroupOfGroups;
    readonly EcosystemAndEnterprise: GroupOfGroups;
    readonly Foundations: GroupOfGroups;
    readonly FriendsOfRAndDVirasana: GroupOfGroups;
    readonly HorizontalTeam: GroupOfGroups;
    readonly Infrastructure: GroupOfGroups;
    readonly PlgAndPricing: GroupOfGroups;
    readonly ProductExcellenceUxr: GroupOfGroups;
    readonly RAndDLeadershipAndOps: GroupOfGroups;
    readonly Security: GroupOfGroups;
};
export const GroupsOfGroups: GroupsOfGroupsType = {
    AiAccelerator: createGroupOfGroupsWithGetters({
        description: "AI Accelerator",
        id: 1209335461188762,
        name: "AiAccelerator",
        orgId: 1,
    }),
    Align: createGroupOfGroupsWithGetters({
        description: "Align",
        id: 1212620786456026,
        name: "Align",
        orgId: 1,
    }),
    AsanaAi: createGroupOfGroupsWithGetters({
        description: "Asana AI",
        id: 1205155850225053,
        name: "AsanaAi",
        orgId: 1,
    }),
    AsanaForDev: createGroupOfGroupsWithGetters({
        description: "Asana for Dev",
        id: 1212639887951184,
        name: "AsanaForDev",
        orgId: 1,
    }),
    AsanaForServices: createGroupOfGroupsWithGetters({
        description: "Asana for Services",
        id: 1212639887951185,
        name: "AsanaForServices",
        orgId: 1,
    }),
    AsanaWorkManagement: createGroupOfGroupsWithGetters({
        description: "Asana Work Management (fka Experiences)",
        id: 1209335461188760,
        name: "AsanaWorkManagement",
        orgId: 1,
    }),
    BizData: createGroupOfGroupsWithGetters({
        description: "Biz Data",
        id: 1211633893938058,
        name: "BizData",
        orgId: 1,
    }),
    Comms: createGroupOfGroupsWithGetters({
        description: "Comms",
        id: 1210007558011039,
        name: "Comms",
        orgId: 1,
    }),
    ContentDesign: createGroupOfGroupsWithGetters({
        description: "Content Design",
        id: 1209335515778597,
        name: "ContentDesign",
        orgId: 1,
    }),
    CoreScienceAndInsightsDashData: createGroupOfGroupsWithGetters({
        description: "Core Science & Insights - Data",
        id: 1209335461188764,
        name: "CoreScienceAndInsightsDashData",
        orgId: 1,
    }),
    DataDashGrowth: createGroupOfGroupsWithGetters({
        description: "Data - Growth",
        id: 1210701540004077,
        name: "DataDashGrowth",
        orgId: 1,
    }),
    DesignSystems: createGroupOfGroupsWithGetters({
        description: "Design Systems",
        id: 1209335461188763,
        name: "DesignSystems",
        orgId: 1,
    }),
    DevProductivity: createGroupOfGroupsWithGetters({
        description: "Dev Productivity",
        id: 1212780509544590,
        name: "DevProductivity",
        orgId: 1,
    }),
    EcosystemAndEnterprise: createGroupOfGroupsWithGetters({
        description: "Ecosystem & Enterprise (fka Enterprise & Monetization)",
        id: 1205155850225056,
        name: "EcosystemAndEnterprise",
        orgId: 1,
    }),
    Foundations: createGroupOfGroupsWithGetters({
        description: "Foundations",
        id: 1201627395238813,
        name: "Foundations",
        orgId: 1,
    }),
    FriendsOfRAndDVirasana: createGroupOfGroupsWithGetters({
        description: "Friends of R&D (Virasana)",
        id: 1209683101140184,
        name: "FriendsOfRAndDVirasana",
        orgId: 1,
    }),
    HorizontalTeam: createGroupOfGroupsWithGetters({
        description: "Horizontal Team",
        id: 1209460847887874,
        name: "HorizontalTeam",
        orgId: 1,
    }),
    Infrastructure: createGroupOfGroupsWithGetters({
        description: "Infrastructure ",
        id: 1209335461188759,
        name: "Infrastructure",
        orgId: 1,
    }),
    PlgAndPricing: createGroupOfGroupsWithGetters({
        description: "PLG & Pricing",
        id: 1209335461188761,
        name: "PlgAndPricing",
        orgId: 1,
    }),
    ProductExcellenceUxr: createGroupOfGroupsWithGetters({
        description: "Product Excellence UXR",
        id: 1209335515778598,
        name: "ProductExcellenceUxr",
        orgId: 1,
    }),
    RAndDLeadershipAndOps: createGroupOfGroupsWithGetters({
        description: "R&D Leadership & Ops ",
        id: 1205156618852924,
        name: "RAndDLeadershipAndOps",
        orgId: 1,
    }),
    Security: createGroupOfGroupsWithGetters({
        description: "Security",
        id: 1212780509544589,
        name: "Security",
        orgId: 1,
    }),
} as const;
GroupOfGroupsRegistry.register(1209335461188762, GroupsOfGroups.AiAccelerator);
GroupOfGroupsRegistry.register(1212620786456026, GroupsOfGroups.Align);
GroupOfGroupsRegistry.register(1205155850225053, GroupsOfGroups.AsanaAi);
GroupOfGroupsRegistry.register(1212639887951184, GroupsOfGroups.AsanaForDev);
GroupOfGroupsRegistry.register(1212639887951185, GroupsOfGroups.AsanaForServices);
GroupOfGroupsRegistry.register(1209335461188760, GroupsOfGroups.AsanaWorkManagement);
GroupOfGroupsRegistry.register(1211633893938058, GroupsOfGroups.BizData);
GroupOfGroupsRegistry.register(1210007558011039, GroupsOfGroups.Comms);
GroupOfGroupsRegistry.register(1209335515778597, GroupsOfGroups.ContentDesign);
GroupOfGroupsRegistry.register(1209335461188764, GroupsOfGroups.CoreScienceAndInsightsDashData);
GroupOfGroupsRegistry.register(1210701540004077, GroupsOfGroups.DataDashGrowth);
GroupOfGroupsRegistry.register(1209335461188763, GroupsOfGroups.DesignSystems);
GroupOfGroupsRegistry.register(1212780509544590, GroupsOfGroups.DevProductivity);
GroupOfGroupsRegistry.register(1205155850225056, GroupsOfGroups.EcosystemAndEnterprise);
GroupOfGroupsRegistry.register(1201627395238813, GroupsOfGroups.Foundations);
GroupOfGroupsRegistry.register(1209683101140184, GroupsOfGroups.FriendsOfRAndDVirasana);
GroupOfGroupsRegistry.register(1209460847887874, GroupsOfGroups.HorizontalTeam);
GroupOfGroupsRegistry.register(1209335461188759, GroupsOfGroups.Infrastructure);
GroupOfGroupsRegistry.register(1209335461188761, GroupsOfGroups.PlgAndPricing);
GroupOfGroupsRegistry.register(1209335515778598, GroupsOfGroups.ProductExcellenceUxr);
GroupOfGroupsRegistry.register(1205156618852924, GroupsOfGroups.RAndDLeadershipAndOps);
GroupOfGroupsRegistry.register(1212780509544589, GroupsOfGroups.Security);
