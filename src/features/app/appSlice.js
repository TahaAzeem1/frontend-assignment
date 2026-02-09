import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  viewport: "desktop", // desktop | mobile
  sidebarOpen: false,
  activeFilter: "all",
  selectedId: null,

  // requirement: "store data in objects (no forms)"
  itemsById: {
    // example seeded items
    "a1": {
      id: "a1",
      title: "Sample Card A",
      subtitle: "Tap / click to select",
      status: "active",
      image: "/vite.svg",
      notes: "This is demo content. Replace with XD content.",
      updatedAt: Date.now(),
    },
    "b2": {
      id: "b2",
      title: "Sample Card B",
      subtitle: "Persisted in localStorage",
      status: "draft",
      image: "/vite.svg",
      notes: "Replace with real data mapping from XD behavior.",
      updatedAt: Date.now(),
    },
  },

  toast: null, // { type:'success'|'error'|'info', message:string }
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setViewport(state, action) {
      state.viewport = action.payload;
    },

    setSidebarOpen(state, action) {
      state.sidebarOpen = !!action.payload;
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },

    setActiveFilter(state, action) {
      state.activeFilter = action.payload;
    },

    selectItem(state, action) {
      state.selectedId = action.payload;
    },

    createItem(state, action) {
      const title = action.payload?.title || "New Item";
      const id = nanoid(8);
      state.itemsById[id] = {
        id,
        title,
        subtitle: "Newly created",
        status: "draft",
        image: "/vite.svg",
        notes: "",
        updatedAt: Date.now(),
      };
      state.selectedId = id;
      state.toast = { type: "success", message: "Item created" };
    },

    updateItem(state, action) {
      const { id, patch } = action.payload || {};
      if (!id || !state.itemsById[id]) return;
      state.itemsById[id] = {
        ...state.itemsById[id],
        ...patch,
        updatedAt: Date.now(),
      };
      state.toast = { type: "success", message: "Changes saved" };
    },

    deleteItem(state, action) {
      const id = action.payload;
      if (!id || !state.itemsById[id]) return;
      delete state.itemsById[id];
      if (state.selectedId === id) state.selectedId = null;
      state.toast = { type: "info", message: "Item deleted" };
    },

    showToast(state, action) {
      state.toast = action.payload;
    },
    clearToast(state) {
      state.toast = null;
    },
  },
});

export const {
  setViewport,
  setSidebarOpen,
  toggleSidebar,
  setActiveFilter,
  selectItem,
  createItem,
  updateItem,
  deleteItem,
  showToast,
  clearToast,
} = appSlice.actions;

export default appSlice.reducer;
