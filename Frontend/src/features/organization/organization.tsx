"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import type { Session } from "../auth/domain";
import type { User } from "../users/domain";
import type { Store } from "./domain";
import { organizationPaths as paths } from "./api";
import { StoreTable } from "./components/store-table";
import { UserTable } from "../users/components/user-table";
import { useResource } from "../../shared/hooks/use-resource";
import { useActions } from "../../shared/hooks/use-actions";
import { Panel, Button } from "../../shared/ui/panel";
import { State } from "../../shared/ui/feedback";
import { PageHeading } from "../../shared/ui/page-heading";
import type { Field } from "../../shared/ui/action-dialog";

const storeFields: Field[] = [
  { name: "storeCode", label: "Store code", required: true },
  { name: "name", label: "Store name", required: true },
  { name: "location", label: "Location" },
];

export default function Organization({ session }: { session: Session }) {
  const manager = session.role === "MANAGER";
  const [storeId, setStoreId] = useState("");
  const [leadId, setLeadId] = useState("");
  const actions = useActions(session.accessToken, action => {
    if (action.title === "Archive store" || action.title === "Transfer store ownership") {
      setStoreId(""); setLeadId("");
    }
    if (action.title === "Unassign Team Lead") setLeadId("");
  });
  const stores = useResource<Store[]>(manager ? paths.stores : paths.teamLeadStores, session.accessToken, actions.revision);
  const leads = useResource<User[]>(manager && storeId ? paths.leads(storeId) : null, session.accessToken, actions.revision);
  const recruiters = useResource<User[]>(manager && storeId && leadId ? paths.recruiters(storeId, leadId) : null, session.accessToken, actions.revision);

  const selectedStore = stores.data?.find(store => store.storeId === storeId);
  const selectedLead = leads.data?.find(lead => lead.userId === leadId);
  const leadStoreRecruiters = useResource<User[]>(!manager && storeId ? paths.teamLeadStoreRecruiters(storeId) : null, session.accessToken, actions.revision);

  function edit(store?: Store) {
    actions.open(store ? { title: "Edit store", method: "PUT", path: paths.store(store.storeId),
      initial: { name: store.name, location: store.location || "" }, fields: storeFields.slice(1) }
      : { title: "Create store", method: "POST", path: paths.stores, fields: storeFields });
  }
  function transfer(store: Store) {
    actions.open({ title: "Transfer store ownership", method: "PUT", path: paths.transfer(store.storeId),
      description: "The store will move to the selected Manager.", optionPath: paths.managers, optionField: "userId",
      fields: [{ name: "userId", label: "Manager", type: "select", required: true }], danger: true });
  }
  function archive(store: Store) {
    actions.open({ title: "Archive store", method: "DELETE", path: paths.store(store.storeId), danger: true,
      description: "Archive " + store.name + ". Unassign its Team Leads first." });
  }
  function assign(kind: "lead" | "recruiter") {
    const lead = kind === "lead";
    actions.open({ title: lead ? "Assign Team Lead" : "Assign Recruiter", method: "POST",
      path: lead ? paths.leads(storeId) : paths.recruiters(storeId, leadId),
      optionPath: lead ? paths.availableLeads : paths.availableRecruiters, optionField: "userId",
      fields: [{ name: "userId", label: lead ? "Team Lead" : "Recruiter", type: "select", required: true }] });
  }
  function leadAssign() {
    actions.open({ title: "Assign Recruiter", method: "POST", path: paths.teamLeadStoreRecruiters(storeId),
      optionPath: paths.teamLeadAvailableRecruiters(storeId), optionField: "userId",
      fields: [{ name: "userId", label: "Recruiter", type: "select", required: true }] });
  }

  function unassign(user: User, kind: "lead" | "recruiter") {
    const lead = kind === "lead";
    actions.open({ title: lead ? "Unassign Team Lead" : "Unassign Recruiter", method: "DELETE",
      path: lead ? paths.lead(storeId, user.userId) : paths.recruiters(storeId, leadId) + "/" + encodeURIComponent(user.userId),
      danger: true, description: lead ? "Remove this lead's recruiters first." : "Remove this recruiter assignment?" });
  }
  return <>
    <PageHeading title="Stores & teams" subtitle="Review stores and team assignments." refresh={actions.refresh}/>
    <Panel title="Stores" subtitle={manager ? "Select a store to assign Team Leads." : "Select an assigned store to manage its recruiters."}
      action={manager && <Button onClick={() => edit()}><Plus size={17}/> New store</Button>}>
      <State resource={stores}>{rows => <StoreTable stores={rows} manager={manager} selectedId={storeId}
        select={id => { setStoreId(id); setLeadId(""); }} edit={edit} transfer={transfer} archive={archive}/>}</State>
    </Panel>
    {manager && storeId && <Panel title="Team Lead assignments" subtitle={selectedStore?.name || "Selected store"}
      action={<Button onClick={() => assign("lead")}><Plus size={17}/> Assign lead</Button>}>
      <State resource={leads}>{rows => <UserTable users={rows} actions={u => <>
        <button className="small-button" onClick={() => setLeadId(u.userId)}>Recruiters</button>
        <button className="small-button danger-text" onClick={() => unassign(u, "lead")}>Unassign</button>
      </>}/>}</State>
    </Panel>}
    {manager && storeId && leadId && <Panel title="Assigned recruiters" subtitle={selectedLead?.email || "Selected Team Lead"}
      action={<Button onClick={() => assign("recruiter")}><Plus size={17}/> Assign recruiter</Button>}>
      <State resource={recruiters}>{rows => <UserTable users={rows} actions={u =>
        <button className="small-button danger-text" onClick={() => unassign(u, "recruiter")}>Unassign</button>}/>}</State>
    </Panel>}
    {!manager && storeId && <Panel title="Store recruiters" subtitle="Recruiters assigned to you for this store."
      action={<Button onClick={leadAssign}><Plus size={17}/> Assign recruiter</Button>}>
      <State resource={leadStoreRecruiters}>{rows => <UserTable users={rows}/>}</State>
    </Panel>}
    {actions.dialog}
  </>;
}