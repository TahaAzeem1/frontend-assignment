import { useDispatch, useSelector } from "react-redux";
import { selectSelectedItem } from "../features/app/selectors";
import { showToast, updateItem } from "../features/app/appSlice";

export default function Details() {
  const dispatch = useDispatch();
  const item = useSelector(selectSelectedItem);

  if (!item) {
    return (
      <section className="page">
        <h1 className="h1">Details</h1>
        <p className="hint">No item selected. Go to Home and select a card.</p>
      </section>
    );
  }

  return (
    <section className="page">
      <div className="page__header">
        <h1 className="h1">Details</h1>
      </div>

      <div className="panel">
        <div className="panel__row">
          <div className="label">Title</div>
          <div className="value">{item.title}</div>
        </div>

        <div className="panel__row">
          <div className="label">Status</div>
          <div className="value">{item.status}</div>
        </div>

        <div className="panel__row">
          <div className="label">Notes (stored as object)</div>
          <div className="value">{item.notes || "—"}</div>
        </div>

        <div className="panel__actions">
          <button
            className="btn"
            onClick={() => {
              dispatch(updateItem({ id: item.id, patch: { notes: "Updated notes at " + new Date().toLocaleString() } }));
            }}
          >
            Save Notes (object)
          </button>

          <button
            className="btn btn--ghost"
            onClick={() => dispatch(showToast({ type: "info", message: "Replace this screen with XD details view" }))}
          >
            Show Info
          </button>
        </div>
      </div>
    </section>
  );
}
