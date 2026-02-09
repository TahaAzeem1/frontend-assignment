import { useDispatch, useSelector } from "react-redux";
import {
  selectActiveFilter,
  selectFilteredItems,
  selectSelectedId,
} from "../features/app/selectors";
import {
  createItem,
  deleteItem,
  selectItem,
  setActiveFilter,
  updateItem,
} from "../features/app/appSlice";
import LazyImage from "../components/LazyImage";

export default function Home() {
  const dispatch = useDispatch();
  const filter = useSelector(selectActiveFilter);
  const items = useSelector(selectFilteredItems);
  const selectedId = useSelector(selectSelectedId);

  return (
    <section className="page">
      <div className="page__header">
        <h1 className="h1">Home</h1>

        <div className="actions">
          <button
            className="btn"
            onClick={() => dispatch(createItem({ title: "New XD Item" }))}
            type="button"
          >
            + Create
          </button>
        </div>
      </div>

      <div className="filters" role="tablist" aria-label="Status filters">
        {["all", "active", "draft"].map((x) => (
          <button
            key={x}
            className={`chip ${filter === x ? "is-active" : ""}`}
            onClick={() => dispatch(setActiveFilter(x))}
            role="tab"
            aria-selected={filter === x}
            type="button"
          >
            {x}
          </button>
        ))}
      </div>

      <div className="grid">
        {items.map((it) => (
          <article
            key={it.id}
            className={`card ${selectedId === it.id ? "is-selected" : ""}`}
            tabIndex={0}
            role="button"
            aria-label={`Select ${it.title}`}
            onClick={() => dispatch(selectItem(it.id))}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ")
                dispatch(selectItem(it.id));
            }}
          >
            <div className="card__media">
              <LazyImage src={it.image} alt={it.title} className="card__img" />
              <div className={`badge badge--${it.status}`}>{it.status}</div>
            </div>

            <div className="card__body">
              <div className="card__title">{it.title}</div>
              <div className="card__sub">{it.subtitle}</div>

              <div className="card__row">
                <button
                  className="btn btn--ghost"
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch(
                      updateItem({
                        id: it.id,
                        patch: {
                          status: it.status === "active" ? "draft" : "active",
                        },
                      })
                    );
                  }}
                >
                  Toggle Status
                </button>

                <button
                  className="btn btn--danger"
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch(deleteItem(it.id));
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
