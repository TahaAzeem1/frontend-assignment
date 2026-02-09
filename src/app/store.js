import { configureStore } from "@reduxjs/toolkit";
import { rootReducer } from "./rootReducer";
import { loadState, saveState } from "../utils/storage.js";


const preloaded = loadState();

function pickPersistState(state) {
  // keep it minimal for performance
  return {
    app: {
      ...state.app,
      // viewport could be derived; ok to keep or remove
    },
  };
}

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: preloaded,
  middleware: (gdm) => gdm(),
});

let t;
store.subscribe(() => {
  clearTimeout(t);
  t = setTimeout(() => {
    saveState(pickPersistState(store.getState()));
  }, 150);
});
