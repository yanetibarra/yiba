import type { Group, GroupOfGroups, Team } from "tools/entities/code/typescript/entities";
import { GroupRegistry, GroupOfGroupsRegistry, TeamRegistry, } from "tools/entities/code/typescript/entities";
import type { AsanaGid } from "tools/entities/code/typescript/types";
function createGroupWithGetters(data: Omit<Group, "groupOfGroups" | "teams">): Group {
    const instance = data as Group;
    Object.defineProperty(instance, "groupOfGroups", {
        get(): GroupOfGroups | undefined {
            if (this.groupOfGroupsId === undefined) {
                return undefined;
            }
            return GroupOfGroupsRegistry.get(this.groupOfGroupsId!);
        },
        enumerable: true,
        configurable: true,
    });
    Object.defineProperty(instance, "teams", {
        get(): Team[] {
            return TeamRegistry.values().filter(item => item.groupId === this.id);
        },
        enumerable: true,
        configurable: true,
    });
    Object.defineProperty(instance, "toJSON", {
        value: function () {
            return {
                description: this.description,
                gid: this.gid,
                groupOfGroupsId: this.groupOfGroupsId,
                id: this.id,
                name: this.name,
            };
        },
        enumerable: false,
        configurable: true,
    });
    return instance;
}
export type GroupsType = {
    readonly Adapt: Group;
    readonly Admin: Group;
    readonly Adoption: Group;
    readonly AiAccelerator: Group;
    readonly Align: Group;
    readonly AsanaAi: Group;
    readonly AsanaForDev: Group;
    readonly AsanaForIt: Group;
    readonly AsanaForServices: Group;
    readonly Comms: Group;
    readonly ContentDesign: Group;
    readonly Coordinate: Group;
    readonly CoreScienceAndInsightsDashData: Group;
    readonly Data: Group;
    readonly DataInfrastructure: Group;
    readonly DesignSystems: Group;
    readonly DevelopmentProductivity: Group;
    readonly Ecosystem: Group;
    readonly EnterpriseInfrastructure: Group;
    readonly Frameworks: Group;
    readonly Mobile: Group;
    readonly Pay: Group;
    readonly Platform: Group;
    readonly ProductExcellenceUxr: Group;
    readonly ProductInfrastructure: Group;
    readonly RAndDOps: Group;
    readonly SecurityEngineering: Group;
    readonly SharingAndPermissions: Group;
    readonly SiteReliabilityEngineering: Group;
    readonly Src: Group;
    readonly Storm: Group;
};
export const Groups: GroupsType = {
    Adapt: createGroupWithGetters({
        description: "Adapt",
        gid: 1209668418257142 as AsanaGid,
        groupOfGroupsId: 1209335461188760,
        id: 1209668418257142,
        name: "Adapt",
    }),
    Admin: createGroupWithGetters({
        description: "Admin",
        gid: 1201441264399893 as AsanaGid,
        groupOfGroupsId: 1205155850225056,
        id: 1201441264399893,
        name: "Admin",
    }),
    Adoption: createGroupWithGetters({
        description: "Adoption",
        gid: 1201441264399891 as AsanaGid,
        groupOfGroupsId: 1209335461188761,
        id: 1201441264399891,
        name: "Adoption",
    }),
    AiAccelerator: createGroupWithGetters({
        description: "AI Accelerator",
        gid: 1205643520134748 as AsanaGid,
        groupOfGroupsId: 1205155850225053,
        id: 1205643520134748,
        name: "AiAccelerator",
    }),
    Align: createGroupWithGetters({
        description: "Align",
        gid: 1201441264399887 as AsanaGid,
        groupOfGroupsId: 1212620786456026,
        id: 1201441264399887,
        name: "Align",
    }),
    AsanaAi: createGroupWithGetters({
        description: "Asana AI",
        gid: 1209335333995487 as AsanaGid,
        groupOfGroupsId: 1205155850225053,
        id: 1209335333995487,
        name: "AsanaAi",
    }),
    AsanaForDev: createGroupWithGetters({
        description: "Asana for Dev",
        gid: 1212639887951187 as AsanaGid,
        groupOfGroupsId: 1212639887951184,
        id: 1212639887951187,
        name: "AsanaForDev",
    }),
    AsanaForIt: createGroupWithGetters({
        description: "Asana for IT",
        gid: 1212663444073773 as AsanaGid,
        id: 1212663444073773,
        name: "AsanaForIt",
    }),
    AsanaForServices: createGroupWithGetters({
        description: "Asana for Services",
        gid: 1212639887951188 as AsanaGid,
        groupOfGroupsId: 1212639887951185,
        id: 1212639887951188,
        name: "AsanaForServices",
    }),
    Comms: createGroupWithGetters({
        description: "Comms",
        gid: 1201441264399890 as AsanaGid,
        groupOfGroupsId: 1209335461188760,
        id: 1201441264399890,
        name: "Comms",
    }),
    ContentDesign: createGroupWithGetters({
        description: "Content Design",
        gid: 1209335543120611 as AsanaGid,
        id: 1209335543120611,
        name: "ContentDesign",
    }),
    Coordinate: createGroupWithGetters({
        description: "Coordinate",
        gid: 1201441264399888 as AsanaGid,
        groupOfGroupsId: 1209335461188760,
        id: 1201441264399888,
        name: "Coordinate",
    }),
    CoreScienceAndInsightsDashData: createGroupWithGetters({
        description: "Core Science & Insights - Data",
        gid: 1209335543120610 as AsanaGid,
        groupOfGroupsId: 1209335461188764,
        id: 1209335543120610,
        name: "CoreScienceAndInsightsDashData",
    }),
    Data: createGroupWithGetters({
        description: "Data",
        gid: 1210701669675047 as AsanaGid,
        id: 1210701669675047,
        name: "Data",
    }),
    DataInfrastructure: createGroupWithGetters({
        description: "Data Infrastructure",
        gid: 1201441264399897 as AsanaGid,
        groupOfGroupsId: 1201627395238813,
        id: 1201441264399897,
        name: "DataInfrastructure",
    }),
    DesignSystems: createGroupWithGetters({
        description: "Design Systems",
        gid: 1209335543120612 as AsanaGid,
        groupOfGroupsId: 1209460847887874,
        id: 1209335543120612,
        name: "DesignSystems",
    }),
    DevelopmentProductivity: createGroupWithGetters({
        description: "Development Productivity (née Dev Lifecycle)",
        gid: 1201441264399900 as AsanaGid,
        groupOfGroupsId: 1212780509544590,
        id: 1201441264399900,
        name: "DevelopmentProductivity",
    }),
    Ecosystem: createGroupWithGetters({
        description: "Ecosystem",
        gid: 1212663444073774 as AsanaGid,
        groupOfGroupsId: 1205155850225056,
        id: 1212663444073774,
        name: "Ecosystem",
    }),
    EnterpriseInfrastructure: createGroupWithGetters({
        description: "Enterprise Infrastructure",
        gid: 1209335333995490 as AsanaGid,
        groupOfGroupsId: 1201627395238813,
        id: 1209335333995490,
        name: "EnterpriseInfrastructure",
    }),
    Frameworks: createGroupWithGetters({
        description: "Frameworks",
        gid: 1201441264399899 as AsanaGid,
        groupOfGroupsId: 1201627395238813,
        id: 1201441264399899,
        name: "Frameworks",
    }),
    Mobile: createGroupWithGetters({
        description: "Mobile",
        gid: 1210007110490829 as AsanaGid,
        groupOfGroupsId: 1209335461188760,
        id: 1210007110490829,
        name: "Mobile",
    }),
    Pay: createGroupWithGetters({
        description: "Pay",
        gid: 1201441264399892 as AsanaGid,
        groupOfGroupsId: 1209335461188761,
        id: 1201441264399892,
        name: "Pay",
    }),
    Platform: createGroupWithGetters({
        description: "Platform",
        gid: 1209335333995492 as AsanaGid,
        groupOfGroupsId: 1201627395238813,
        id: 1209335333995492,
        name: "Platform",
    }),
    ProductExcellenceUxr: createGroupWithGetters({
        description: "Product Excellence UXR",
        gid: 1209335543120613 as AsanaGid,
        id: 1209335543120613,
        name: "ProductExcellenceUxr",
    }),
    ProductInfrastructure: createGroupWithGetters({
        description: "Product Infrastructure (née Backend)",
        gid: 1209335333995489 as AsanaGid,
        groupOfGroupsId: 1201627395238813,
        id: 1209335333995489,
        name: "ProductInfrastructure",
    }),
    RAndDOps: createGroupWithGetters({
        description: "R&D Ops",
        gid: 1209335543120614 as AsanaGid,
        id: 1209335543120614,
        name: "RAndDOps",
    }),
    SecurityEngineering: createGroupWithGetters({
        description: "Security Engineering",
        gid: 1201441264399901 as AsanaGid,
        groupOfGroupsId: 1212780509544589,
        id: 1201441264399901,
        name: "SecurityEngineering",
    }),
    SharingAndPermissions: createGroupWithGetters({
        description: "Sharing & Permissions",
        gid: 1207818618570122 as AsanaGid,
        groupOfGroupsId: 1205155850225056,
        id: 1207818618570122,
        name: "SharingAndPermissions",
    }),
    SiteReliabilityEngineering: createGroupWithGetters({
        description: "Site Reliability Engineering",
        gid: 1209335333995491 as AsanaGid,
        groupOfGroupsId: 1209335461188759,
        id: 1209335333995491,
        name: "SiteReliabilityEngineering",
    }),
    Src: createGroupWithGetters({
        description: "SRC",
        gid: 1209335333995488 as AsanaGid,
        groupOfGroupsId: 1212780509544589,
        id: 1209335333995488,
        name: "Src",
    }),
    Storm: createGroupWithGetters({
        description: "STORM",
        gid: 1212663444073775 as AsanaGid,
        groupOfGroupsId: 1212780509544589,
        id: 1212663444073775,
        name: "Storm",
    }),
} as const;
GroupRegistry.register(1209668418257142, Groups.Adapt);
GroupRegistry.register(1201441264399893, Groups.Admin);
GroupRegistry.register(1201441264399891, Groups.Adoption);
GroupRegistry.register(1205643520134748, Groups.AiAccelerator);
GroupRegistry.register(1201441264399887, Groups.Align);
GroupRegistry.register(1209335333995487, Groups.AsanaAi);
GroupRegistry.register(1212639887951187, Groups.AsanaForDev);
GroupRegistry.register(1212663444073773, Groups.AsanaForIt);
GroupRegistry.register(1212639887951188, Groups.AsanaForServices);
GroupRegistry.register(1201441264399890, Groups.Comms);
GroupRegistry.register(1209335543120611, Groups.ContentDesign);
GroupRegistry.register(1201441264399888, Groups.Coordinate);
GroupRegistry.register(1209335543120610, Groups.CoreScienceAndInsightsDashData);
GroupRegistry.register(1210701669675047, Groups.Data);
GroupRegistry.register(1201441264399897, Groups.DataInfrastructure);
GroupRegistry.register(1209335543120612, Groups.DesignSystems);
GroupRegistry.register(1201441264399900, Groups.DevelopmentProductivity);
GroupRegistry.register(1212663444073774, Groups.Ecosystem);
GroupRegistry.register(1209335333995490, Groups.EnterpriseInfrastructure);
GroupRegistry.register(1201441264399899, Groups.Frameworks);
GroupRegistry.register(1210007110490829, Groups.Mobile);
GroupRegistry.register(1201441264399892, Groups.Pay);
GroupRegistry.register(1209335333995492, Groups.Platform);
GroupRegistry.register(1209335543120613, Groups.ProductExcellenceUxr);
GroupRegistry.register(1209335333995489, Groups.ProductInfrastructure);
GroupRegistry.register(1209335543120614, Groups.RAndDOps);
GroupRegistry.register(1201441264399901, Groups.SecurityEngineering);
GroupRegistry.register(1207818618570122, Groups.SharingAndPermissions);
GroupRegistry.register(1209335333995491, Groups.SiteReliabilityEngineering);
GroupRegistry.register(1209335333995488, Groups.Src);
GroupRegistry.register(1212663444073775, Groups.Storm);
