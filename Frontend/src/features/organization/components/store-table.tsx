import type { Store } from "../domain";
import { Empty } from "../../../shared/ui/feedback";

export function StoreTable({ stores, manager, selectedId, select, edit, transfer, archive }: {
  stores: Store[]; manager: boolean; selectedId: string; select: (id: string) => void;
  edit: (store: Store) => void; transfer: (store: Store) => void; archive: (store: Store) => void;
}) {
  if (!stores.length) return <Empty text="No stores found"/>;
  return <div className="table-scroll"><table><thead><tr><th>Store</th><th>Location</th><th>Status</th><th>Actions</th></tr></thead>
    <tbody>{stores.map(store => <tr key={store.storeId}>
      <td><div className="store-link"><strong>{store.name}</strong><small>{store.storeCode}</small></div></td>
      <td>{store.location || "—"}</td><td><span className="pill">{store.status}</span></td>
      <td><div className="row-actions">
        <button className="small-button" aria-pressed={selectedId === store.storeId} onClick={() => select(store.storeId)}>
          {selectedId === store.storeId ? "Selected" : "Select store"}
        </button>
        {manager && <>
          <button className="small-button" onClick={() => edit(store)}>Edit</button>
          <button className="small-button" onClick={() => transfer(store)}>Transfer</button>
          <button className="small-button danger-text" onClick={() => archive(store)}>Archive</button>
        </>}
      </div></td>
    </tr>)}</tbody></table></div>;
}