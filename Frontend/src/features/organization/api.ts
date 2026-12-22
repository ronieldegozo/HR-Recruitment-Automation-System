const id = encodeURIComponent;
const store = (storeId: string) => "/manager/stores/" + id(storeId);
const leads = (storeId: string) => store(storeId) + "/team-leads";
const lead = (storeId: string, leadId: string) => leads(storeId) + "/" + id(leadId);
export const organizationPaths = {
  stores: "/manager/stores",
  store,
  transfer: (storeId: string) => store(storeId) + "/manager",
  managers: "/manager/available-managers",
  availableLeads: "/manager/available-team-leads",
  availableRecruiters: "/manager/available-recruiters",
  leads,
  lead,
  recruiters: (storeId: string, leadId: string) => lead(storeId, leadId) + "/recruiters",
  teamLeadStoreRecruiters: (storeId: string) => "/team-lead/stores/" + id(storeId) + "/recruiters",
  teamLeadAvailableRecruiters: (storeId: string) => "/team-lead/stores/" + id(storeId) + "/available-recruiters",
  teamLeadStores: "/team-lead/stores",
  teamLeadRecruiters: "/team-lead/recruiters",
};