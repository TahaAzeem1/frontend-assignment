import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectToast } from "../features/app/selectors";
import { clearToast } from "../features/app/appSlice";

export default function Toast() {
  const dispatch = useDispatch();
  const toast = useSelector(selectToast);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => dispatch(clearToast()), 2500);
    return () => clearTimeout(t);
  }, [toast, dispatch]);

  if (!toast) return null;

  return (
    <div className={`toast toast--${toast.type}`} role="status" aria-live="polite">
      <div className="toast__msg">{toast.message}</div>
      <button className="toast__btn" onClick={() => dispatch(clearToast())} aria-label="Close toast">
        ✕
      </button>
    </div>
  );
}
